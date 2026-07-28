import { redirect } from "next/navigation";

// The chat surface lives in the signed-in workspace; AuthGuard there handles
// sending guests to the login page with a return path.
export default function ChatPage() {
  redirect("/dashboard");
}
