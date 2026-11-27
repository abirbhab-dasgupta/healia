import type { CSSProperties } from "react";
import Link from "next/link";
import { ctaVariants } from "@/components/landing/cta";
import { HeroArt } from "./hero-art";

export function Hero() {
    return (
        <section className="hero" id="top" aria-labelledby="hero-title">
            <div className="wrap hero-grid">
                <div className="hero-copy-wrap">
                    <h1 id="hero-title">From hospital papers <em>to clear next steps.</em></h1>
                    <p className="hero-lede">Find follow-up dates and home-care instructions in your hospital papers. Check each detail against the original page, then keep the instructions you’ve reviewed in one care plan.</p>
                    <div className="hero-actions">
                        <Link href="/register" className={ctaVariants({ variant: "primary" })}>Create an account <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
                        <Link href="#how-it-works" className={ctaVariants({ variant: "outline" })}>How it works <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg></Link>
                    </div>
                    <div className="hero-note">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></svg>
                        <span>Read explanations in English, Bengali or Hindi.</span>
                    </div>
                </div>

                <HeroArt aria-label="Illustrative preview of source-linked document review">
                    <div className="art-halo"></div><div className="art-ring"></div>
                    <div className="paper-stack">
                        <div className="paper-back" aria-hidden="true"></div><div className="peek" aria-hidden="true"><div className="peek-in"><svg className="ly" viewBox="0 0 280 340" style={{ "--z": "-14px" } as CSSProperties} aria-hidden="true"><path d="M36 340C36 272 78 238 140 238S244 272 244 340Z" fill="#12403B" /><path d="M192 246C228 258 244 292 244 340H198C208 300 204 272 192 246Z" fill="#0D322E" /><path d="M110 242L140 296L170 242Z" fill="#FAF8F4" /></svg><svg className="ly" viewBox="0 0 280 340" style={{ "--z": "0px" } as CSSProperties} aria-hidden="true"><rect x="122" y="196" width="36" height="56" rx="14" fill="#B57A54" /><path d="M122 222Q140 240 158 222V236Q140 250 122 236Z" fill="#9E6A46" /><circle cx="82" cy="158" r="12" fill="#C98B62" /><circle cx="198" cy="158" r="12" fill="#B57A54" /><ellipse cx="140" cy="152" rx="58" ry="64" fill="#C98B62" /><path d="M180 104C208 134 206 184 172 210C188 178 192 134 180 104Z" fill="#B57A54" /></svg><svg className="ly" viewBox="0 0 280 340" style={{ "--z": "14px" } as CSSProperties} aria-hidden="true"><path d="M78 142C68 72 106 46 142 46C186 46 216 76 202 142C196 108 176 92 142 92C108 92 88 108 78 142Z" fill="#1B2B2A" /><path d="M104 66C120 58 140 56 158 60" fill="none" stroke="#33504B" strokeWidth="6" strokeLinecap="round" /></svg><svg className="ly" viewBox="0 0 280 340" style={{ "--z": "22px" } as CSSProperties} aria-hidden="true"><path d="M104 130Q116 122 128 128M152 128Q164 122 176 130" fill="none" stroke="#1B2B2A" strokeWidth="4" strokeLinecap="round" /><g className="eye"><ellipse cx="116" cy="152" rx="6" ry="7" fill="#1B2B2A" /><ellipse cx="164" cy="152" rx="6" ry="7" fill="#1B2B2A" /></g><circle cx="118" cy="149" r="2" fill="#fff" /><circle cx="166" cy="149" r="2" fill="#fff" /><path d="M140 156Q133 174 143 178" fill="none" stroke="#B57A54" strokeWidth="3" strokeLinecap="round" /><circle cx="100" cy="178" r="8" fill="#D9A07E" /><circle cx="180" cy="178" r="8" fill="#D9A07E" /><path d="M120 188Q140 206 160 188" fill="none" stroke="#1B2B2A" strokeWidth="4" strokeLinecap="round" /></svg><svg className="ly" viewBox="0 0 280 340" style={{ "--z": "20px" } as CSSProperties} aria-hidden="true"><g className="arm"><path d="M214 276C240 268 258 244 262 214" fill="none" stroke="#12403B" strokeWidth="36" strokeLinecap="round" /><circle cx="262" cy="196" r="18" fill="#C98B62" /></g><g transform="translate(62 280) scale(.5)"><path d="M32 4H57Q60 4 60 7V32A28 28 0 0 1 32 60H7Q4 60 4 57V32A28 28 0 0 1 32 4Z" fill="#BFE3DA" /><path d="M18 46C25 38 33 30 42 22" fill="none" stroke="#12403B" strokeWidth="5" strokeLinecap="round" /></g></svg></div></div>
                        <div className="paper-main">
                            <div className="paper-heading">
                                <span className="rx" aria-hidden="true">R<i>x</i></span>
                                <span className="paper-label">Document review</span>
                            </div>
                            <div className="paper-title">A follow-up date,<br />as written.</div>
                            <div className="paper-sub">Sample discharge summary · Fictional patient</div>
                            <div className="source-line w1"></div><div className="source-line w2"></div><div className="source-line w3"></div><div className="source-line w4"></div>
                            <div className="source-quote">
                                <small>Source excerpt · Page 02</small>
                                <strong>Review at outpatient clinic on 14/11/2026.</strong>
                            </div>
                            <div className="paper-status"><span>Source check</span><span className="status matched">✓ Found in document</span></div>
                        </div>
                    </div>
                    <div className="float-card one">
                        <div className="float-title"><span className="float-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 6" /></svg></span>Original wording</div>
                        <p>Open the page where the follow-up date appears.</p>
                    </div>
                    <div className="float-card two">
                        <div className="float-title"><span className="status unreadable">◉ Can’t be read clearly</span></div>
                        <p>An unreadable detail stays out of the care plan.</p>
                    </div>
                    <span className="hero-caption">Document review example</span>
                </HeroArt>
            </div>
        </section>
    );
}
