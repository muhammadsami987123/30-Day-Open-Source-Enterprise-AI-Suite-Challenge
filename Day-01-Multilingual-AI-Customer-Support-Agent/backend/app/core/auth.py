from __future__ import annotations

import secrets
from datetime import datetime, timedelta, timezone
from typing import Any

import bcrypt
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
import jwt

from app.core.config import get_settings
from app.core.database import conn, initialize_database

initialize_database()

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")
settings = get_settings()

# bcrypt hashes at most 72 bytes of input and raises on anything longer.
BCRYPT_MAX_BYTES = 72


def _encode_password(password: str) -> bytes:
    return password.encode("utf-8")[:BCRYPT_MAX_BYTES]


def _utcnow() -> datetime:
    return datetime.now(timezone.utc)


def hash_password(password: str) -> str:
    return bcrypt.hashpw(_encode_password(password), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain_password: str, hashed_password: str) -> bool:
    try:
        return bcrypt.checkpw(_encode_password(plain_password), hashed_password.encode("utf-8"))
    except ValueError:
        # Stored hash is malformed (e.g. hand-edited row) — treat as a failed login.
        return False


def get_user_by_email(email: str) -> dict[str, Any] | None:
    row = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
    return dict(row) if row else None


def get_user_by_id(user_id: int) -> dict[str, Any] | None:
    row = conn.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
    return dict(row) if row else None


def create_user(name: str, email: str, password: str) -> dict[str, Any]:
    if get_user_by_email(email):
        raise ValueError("A user with that email already exists.")

    hashed_password = hash_password(password)
    created_at = _utcnow().isoformat()
    cursor = conn.execute(
        "INSERT INTO users (name, email, hashed_password, created_at) VALUES (?, ?, ?, ?)",
        (name.strip(), email.lower().strip(), hashed_password, created_at),
    )
    conn.commit()
    user_id = cursor.lastrowid
    return get_user_by_id(user_id)


def authenticate_user(email: str, password: str) -> dict[str, Any] | None:
    user = get_user_by_email(email.lower().strip())
    if not user:
        return None
    if not verify_password(password, user["hashed_password"]):
        return None
    return user


def create_access_token(subject: str, expires_delta: timedelta | None = None) -> str:
    expire = _utcnow() + (expires_delta or timedelta(minutes=settings.access_token_expire_minutes))
    payload = {
        "sub": subject,
        "exp": int(expire.timestamp()),
    }
    return jwt.encode(payload, settings.jwt_secret, algorithm=settings.jwt_algorithm)


def create_password_reset_token(email: str) -> str:
    user = get_user_by_email(email.lower().strip())
    if not user:
        raise ValueError("No account found for that email address.")

    token = secrets.token_urlsafe(32)
    expires_at = (_utcnow() + timedelta(minutes=30)).isoformat()
    conn.execute(
        "INSERT INTO password_resets (user_id, token, expires_at, used) VALUES (?, ?, ?, 0)",
        (user["id"], token, expires_at),
    )
    conn.commit()
    return token


def verify_password_reset_token(token: str) -> dict[str, Any] | None:
    row = conn.execute(
        "SELECT pr.expires_at AS reset_expires_at, u.* FROM password_resets pr "
        "JOIN users u ON u.id = pr.user_id WHERE pr.token = ? AND pr.used = 0",
        (token,),
    ).fetchone()
    if not row:
        return None

    expires_at = datetime.fromisoformat(row["reset_expires_at"])
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)
    if expires_at < _utcnow():
        return None

    return dict(row)


def reset_password(token: str, new_password: str) -> dict[str, Any]:
    user = verify_password_reset_token(token)
    if not user:
        raise ValueError("Password reset token is invalid or has expired.")

    hashed_password = hash_password(new_password)
    conn.execute(
        "UPDATE users SET hashed_password = ? WHERE id = ?",
        (hashed_password, user["id"]),
    )
    conn.execute("UPDATE password_resets SET used = 1 WHERE token = ?", (token,))
    conn.commit()
    return get_user_by_id(user["id"])


def get_current_user(token: str = Depends(oauth2_scheme)) -> dict[str, Any]:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials.",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, settings.jwt_secret, algorithms=[settings.jwt_algorithm])
        email = payload.get("sub")
        if email is None:
            raise credentials_exception
    except jwt.PyJWTError:
        raise credentials_exception

    user = get_user_by_email(email)
    if user is None:
        raise credentials_exception
    return user
