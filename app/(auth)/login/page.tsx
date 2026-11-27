import { Suspense } from "react";
import { AuthPage } from "@/components/auth/auth-page";
import { AuthShell } from "@/components/auth/auth-shell";

export const metadata = { title: "Sign in | Healia" };

export default function LoginPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <Suspense fallback={<AuthShell><p role="status">Getting your space ready…</p></AuthShell>}><AuthPage mode="login" searchParams={searchParams} /></Suspense>;
}
