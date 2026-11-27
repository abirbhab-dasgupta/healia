"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, LogOut } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import styles from "./auth-styles";

export function LogoutForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  async function signOut() {
    setBusy(true); setError("");
    try {
      const result = await authClient.signOut();
      if (result.error) setError("We couldn’t sign you out. Please try again.");
      else setDone(true);
    } catch { setError("Check your connection and try signing out again."); }
    finally { setBusy(false); }
  }
  return <div className={styles.formContent}><span className={styles.roundIcon}><LogOut size={25} /></span><span className={styles.formEyebrow}>ACCOUNT ACCESS</span><h1>{done ? "You’re signed out." : "Sign out of Healia?"}</h1><p className={styles.intro}>{done ? "Sign in again whenever you need your documents." : "This will end your session on this device. Your documents and care plan will stay in your account."}</p>{error && <p role="alert" className={styles.error}>{error}</p>}{done ? <Link className={styles.primary} href="/login">Back to sign in <ArrowRight size={18} /></Link> : <button className={styles.primary} onClick={signOut} disabled={busy}>{busy ? "Signing out…" : "Sign out"}<LogOut size={18} /></button>}<p className={styles.switch}><Link href={done ? "/" : "/account"}>{done ? "Return to home" : "Stay signed in"}</Link></p></div>;
}
