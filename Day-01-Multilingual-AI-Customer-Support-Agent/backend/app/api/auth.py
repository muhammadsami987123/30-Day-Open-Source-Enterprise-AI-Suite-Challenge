from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, EmailStr, Field

from app.core.auth import (
    authenticate_user,
    create_access_token,
    create_password_reset_token,
    create_user,
    get_current_user,
    reset_password,
)

router = APIRouter()


class UserResponse(BaseModel):
    name: str
    email: EmailStr


class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


class SignupRequest(BaseModel):
    name: str = Field(..., min_length=1, max_length=80)
    email: EmailStr
    password: str = Field(..., min_length=8, max_length=128)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class PasswordResetRequest(BaseModel):
    email: EmailStr


class PasswordResetConfirm(BaseModel):
    token: str
    new_password: str = Field(..., min_length=8, max_length=128)


@router.post("/signup", response_model=AuthResponse)
async def signup(payload: SignupRequest) -> AuthResponse:
    try:
        user = create_user(payload.name, payload.email, payload.password)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc))

    access_token = create_access_token(user["email"])
    return AuthResponse(
        access_token=access_token,
        user=UserResponse(name=user["name"], email=user["email"]),
    )


@router.post("/login", response_model=AuthResponse)
async def login(payload: LoginRequest) -> AuthResponse:
    user = authenticate_user(payload.email, payload.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    access_token = create_access_token(user["email"])
    return AuthResponse(
        access_token=access_token,
        user=UserResponse(name=user["name"], email=user["email"]),
    )


@router.get("/me", response_model=UserResponse)
async def me(current_user: dict = Depends(get_current_user)) -> UserResponse:
    return UserResponse(name=current_user["name"], email=current_user["email"])


@router.post("/password-reset/request")
async def request_password_reset(payload: PasswordResetRequest) -> dict:
    try:
        reset_token = create_password_reset_token(payload.email)
    except ValueError:
        # Do not leak whether the email exists.
        return {
            "message": "If an account exists for that email, a reset token has been generated.",
            "debug_token": None,
        }

    return {
        "message": "Password reset token generated. In production this would be emailed to the user.",
        "debug_token": reset_token,
    }


@router.post("/password-reset/confirm")
async def confirm_password_reset(payload: PasswordResetConfirm) -> dict:
    try:
        reset_password(payload.token, payload.new_password)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc))
    return {"message": "Password has been reset. You can now sign in with your new password."}
