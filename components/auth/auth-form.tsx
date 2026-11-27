"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff, LoaderCircle, LockKeyhole, Mail, UserRound } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import styles from "./auth-styles";

function errorMessage(error: { code?: string; status?: number; message?: string }) {
  if (error.status === 429) return "Too many attempts. Please wait a minute before trying again.";
  if (error.code === "INVALID_EMAIL_OR_PASSWORD") return "The email or password doesn’t match. Please try again.";
  if (error.code?.startsWith("USER_ALREADY_EXISTS")) return "We couldn’t create this account. If you already have an account, try signing in.";
  if (error.code === "PROVIDER_NOT_FOUND") return "Google sign-in is not available yet. Please use your email instead.";
  return "We couldn’t complete that request. Please try again in a moment.";
}

export function AuthForm({ mode, oauthError = false }: { mode: "login" | "register"; oauthError?: boolean }) {
  const register = mode === "register";
  const router = useRouter();
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState<"email" | "google" | null>(null);
  const [error, setError] = useState(oauthError ? "Google sign-in wasn’t completed. Please try again or use your email." : "");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const values = new FormData(event.currentTarget);
    const name = String(values.get("name") || "").trim();
    if (register && !name) { setError("Please enter your name."); return; }
    setBusy("email"); setError("");
    try {
      const credentials = { email: String(values.get("email")).trim(), password: String(values.get("password")), callbackURL: "/dashboard" };
      const result = register
        ? await authClient.signUp.email({ ...credentials, name })
        : await authClient.signIn.email({ ...credentials, rememberMe: values.get("remember") === "on" });
      if (result.error) setError(errorMessage(result.error));
      else { router.replace("/dashboard"); router.refresh(); }
    } catch { setError("We couldn’t connect. Check your connection and try again."); }
    finally { setBusy(null); }
  }

  async function google() {
    if (busy) return;
    setBusy("google"); setError("");
    try {
      const result = await authClient.signIn.social({ provider: "google", callbackURL: "/dashboard", errorCallbackURL: "/login?error=google" });
      if (result.error) { setError(errorMessage(result.error)); setBusy(null); }
    } catch { setError("Google sign-in couldn’t connect. Please try again."); setBusy(null); }
  }

  return (
    <div className={styles.formContent}>
      <div className={styles.tabs}><Link href="/login" aria-current={!register ? "page" : undefined}>Sign in</Link><Link href="/register" aria-current={register ? "page" : undefined}>Create account</Link></div>
      <span className={styles.formEyebrow}>{register ? "REGISTRATION" : "PATIENT ACCESS"}</span>
      <h1>{register ? "Create your account." : "Welcome back."}</h1>
      <p className={styles.intro}>{register ? "Choose how you’d like to sign in to your patient workspace." : "Sign in to review your documents and follow-up tasks."}</p>
      <button className={styles.google} type="button" onClick={google} disabled={!!busy}>{busy === "google" ? <LoaderCircle className={styles.spin} size={18} /> : <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.6 12.23c0-.71-.06-1.39-.18-2.05H12v3.88h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.24c1.89-1.74 2.98-4.3 2.98-7.36Z" /><path fill="#34A853" d="M12 22c2.7 0 4.96-.9 6.62-2.41l-3.24-2.51c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.07v2.59A10 10 0 0 0 12 22Z" /><path fill="#FBBC05" d="M6.41 13.92a6 6 0 0 1 0-3.84V7.49H3.07a10 10 0 0 0 0 9.02l3.34-2.59Z" /><path fill="#EA4335" d="M12 5.96c1.47 0 2.79.5 3.83 1.5L18.7 4.6A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.93 5.49l3.34 2.59C7.2 7.72 9.4 5.96 12 5.96Z" /></svg>}Continue with Google</button>
      <div className={styles.divider}><span>or continue with email</span></div>
      <form onSubmit={submit} className={styles.form} aria-busy={!!busy}>
        {register && <label className={styles.field}>Your name<div className={styles.input}><UserRound size={18} /><input name="name" autoComplete="name" placeholder="Enter your name" required maxLength={100} disabled={!!busy} /></div></label>}
        <label className={styles.field}>Email address<div className={styles.input}><Mail size={18} /><input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} disabled={!!busy} /></div></label>
        <label className={styles.field}>Password<div className={styles.input}><LockKeyhole size={18} /><input name="password" type={visible ? "text" : "password"} autoComplete={register ? "new-password" : "current-password"} placeholder={register ? "Create a password" : "Enter your password"} required minLength={register ? 8 : undefined} maxLength={128} disabled={!!busy} aria-describedby={register ? "password-hint" : undefined} /><button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Hide password" : "Show password"} aria-pressed={visible}>{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></label>
        {register ? <p id="password-hint" className={styles.hint}>Use at least 8 characters.</p> : <label className={styles.remember}><input type="checkbox" name="remember" />Keep me signed in on this device</label>}
        {error && <p className={styles.error} role="alert">{error}</p>}
        <button className={styles.primary} disabled={!!busy}>{busy === "email" ? <><LoaderCircle size={18} className={styles.spin} />{register ? "Creating your account…" : "Signing you in…"}</> : <>{register ? "Create your account" : "Sign in"}<ArrowRight size={18} /></>}</button>
      </form>
      <p className={styles.switch}>{register ? "Already have an account?" : "New to Healia?"} <Link href={register ? "/login" : "/register"}>{register ? "Sign in" : "Create an account"}</Link></p>
      <div className={styles.privacy}><LockKeyhole size={14} /><span>Your account gives you access to your own documents and care plan.</span></div>
    </div>
  );
}

