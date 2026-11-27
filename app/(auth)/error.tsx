"use client";

import { AuthShell } from "@/components/auth/auth-shell";
import styles from "@/components/auth/auth-styles";

export default function AuthError({ reset }: { reset: () => void }) {
  return <AuthShell><div className={styles.formContent}><h1>A little pause.</h1><p className={styles.intro}>We couldn’t reach your account right now. Please try again in a moment.</p><button className={styles.primary} onClick={reset}>Try again</button></div></AuthShell>;
}
