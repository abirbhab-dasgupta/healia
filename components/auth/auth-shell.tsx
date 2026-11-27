import Link from "next/link";
import { ArrowLeft, Check, FileText, Languages, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/landing/logo";
import { AuthAvatar } from "./avatar";
import styles from "./auth-styles";

export function AuthShell({ children, mode = "login" }: { children: React.ReactNode; mode?: "login" | "register" | "logout" | "account" }) {
  const register = mode === "register";
  return (
    <div className={styles.page}>
      <div className="mx-auto mb-2 max-w-[1120px]">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-md px-1 text-sm font-medium text-deep-pine hover:text-brand hover:underline">
          <ArrowLeft size={16} aria-hidden="true" /> Back to home
        </Link>
      </div>
      <main id="main" className={styles.shell}>
        <aside className={styles.story}>
          <Logo className="mb-7 h-auto w-28 max-md:mb-4 max-md:w-24" />
          <span className={styles.eyebrow}>Patient workspace</span>
          <h2>Your discharge papers,<br /><em>in one place.</em></h2>
          <p>Review what your care team wrote and keep track of follow-ups after discharge.</p>
          <div className={styles.scene}>
            <div className={styles.orbit} />
            <div className={styles.note}><span><FileText size={15} /> Discharge summary</span><i /><i /><i /><small><Check size={13} /> Original wording</small></div>
            <AuthAvatar />
            <div className={styles.bubble}>{mode === "logout" ? "Your papers will be here when you return." : register ? "Start with your discharge summary." : "Pick up where you left off."}<span>HEALIA</span></div>
            <div className={styles.language}><Languages size={16} /><span>English <b>·</b> বাংলা <b>·</b> हिन्दी</span></div>
          </div>
          <div className={styles.storyFoot}><ShieldCheck size={19} /><span>Use your own account.<br /><strong>No caregiver required.</strong></span><span className={styles.flower}>✳</span></div>
        </aside>
        <section className={styles.formPanel}>{children}</section>
      </main>
      <footer className={styles.footer}><span>© 2026 Healia</span><span>Post-discharge document review</span></footer>
    </div>
  );
}
