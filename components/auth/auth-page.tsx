import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { AuthShell } from "./auth-shell";
import { AuthForm } from "./auth-form";

export async function AuthPage({ mode, searchParams }: { mode: "login" | "register"; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const session = await getSession();
  if (session) redirect("/dashboard");
  const query = await searchParams;
  return <AuthShell mode={mode}><AuthForm mode={mode} oauthError={!!query.error} /></AuthShell>;
}

