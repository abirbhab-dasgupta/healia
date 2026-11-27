import Link from "next/link";
import { ctaVariants } from "@/components/landing/cta";

export function Closing() {
    return (
        <section className="closing" id="get-started" aria-labelledby="closing-title">
            <div className="wrap">
                <div className="closing-panel">
                    <h2 id="closing-title">Start with your discharge summary.</h2>
                    <p>Create an account to upload your first document and review the instructions for home.</p>
                    <Link href="/register" className={ctaVariants({ variant: "inverse" })}>Create an account <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
                </div>
            </div>
        </section>
    );
}