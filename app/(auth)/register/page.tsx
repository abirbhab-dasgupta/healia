import { Suspense } from "react";
import { AuthPage } from "@/components/auth/auth-page";
import { AuthShell } from "@/components/auth/auth-shell";

export const metadata = { title: "Create your account | Healia" };

export default function RegisterPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <Suspense fallback={<AuthShell mode="register"><p role="status">Getting your space ready…</p></AuthShell>}><AuthPage mode="register" searchParams={searchParams} /></Suspense>;
}
