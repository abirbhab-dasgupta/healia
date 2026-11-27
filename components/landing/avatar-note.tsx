"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

/** A 3D-feeling avatar built from flat layers at different depths. The speech bubble pops when the section scrolls into view. */
export function AvatarNote() {
    const sectionRef = useRef<HTMLElement>(null);
    const tiltRef = useRef<HTMLDivElement>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.intersectionRatio >= 0.55) setInView(true);
                else if (entry.intersectionRatio === 0) setInView(false);
            },
            { threshold: [0, 0.55] },
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    function onPointerMove(e: PointerEvent<HTMLElement>) {
        const tilt = tiltRef.current;
        if (!tilt || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const r = tilt.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
        const y = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
        tilt.style.setProperty("--ay", `${Math.max(-11, Math.min(11, x * 26))}deg`);
        tilt.style.setProperty("--ax", `${Math.max(-6, Math.min(6, -y * 14))}deg`);
    }

    return (
        <section
            ref={sectionRef}
            className={cn("moment", inView && "in")}
            id="note"
            aria-label="A reassuring note"
            onPointerMove={onPointerMove}
        >
            <div className="wrap moment-inner">
                <div className="av-stage" aria-hidden="true">
                    <div className="av-sway">
                        <div className="av-tilt" ref={tiltRef}>
                            <svg className="ly" viewBox="0 0 280 340" style={{ "--z": "-50px" } as CSSProperties} aria-hidden="true"><circle cx="140" cy="196" r="148" fill="#DCEBE4" /></svg>
                            <svg className="ly" viewBox="0 0 280 340" style={{ "--z": "-14px" } as CSSProperties} aria-hidden="true"><path d="M36 340C36 272 78 238 140 238S244 272 244 340Z" fill="#12403B" /><path d="M192 246C228 258 244 292 244 340H198C208 300 204 272 192 246Z" fill="#0D322E" /><path d="M110 242L140 296L170 242Z" fill="#FAF8F4" /></svg>
                            <svg className="ly" viewBox="0 0 280 340" style={{ "--z": "0px" } as CSSProperties} aria-hidden="true"><rect x="122" y="196" width="36" height="56" rx="14" fill="#B57A54" /><path d="M122 222Q140 240 158 222V236Q140 250 122 236Z" fill="#9E6A46" /><circle cx="82" cy="158" r="12" fill="#C98B62" /><circle cx="198" cy="158" r="12" fill="#B57A54" /><ellipse cx="140" cy="152" rx="58" ry="64" fill="#C98B62" /><path d="M180 104C208 134 206 184 172 210C188 178 192 134 180 104Z" fill="#B57A54" /></svg>
                            <svg className="ly" viewBox="0 0 280 340" style={{ "--z": "14px" } as CSSProperties} aria-hidden="true"><path d="M78 142C68 72 106 46 142 46C186 46 216 76 202 142C196 108 176 92 142 92C108 92 88 108 78 142Z" fill="#1B2B2A" /><path d="M104 66C120 58 140 56 158 60" fill="none" stroke="#33504B" strokeWidth="6" strokeLinecap="round" /></svg>
                            <svg className="ly" viewBox="0 0 280 340" style={{ "--z": "22px" } as CSSProperties} aria-hidden="true"><path d="M104 130Q116 122 128 128M152 128Q164 122 176 130" fill="none" stroke="#1B2B2A" strokeWidth="4" strokeLinecap="round" /><g className="eye"><ellipse cx="116" cy="152" rx="6" ry="7" fill="#1B2B2A" /><ellipse cx="164" cy="152" rx="6" ry="7" fill="#1B2B2A" /></g><circle cx="118" cy="149" r="2" fill="#fff" /><circle cx="166" cy="149" r="2" fill="#fff" /><path d="M140 156Q133 174 143 178" fill="none" stroke="#B57A54" strokeWidth="3" strokeLinecap="round" /><circle cx="100" cy="178" r="8" fill="#D9A07E" /><circle cx="180" cy="178" r="8" fill="#D9A07E" /><path d="M120 188Q140 206 160 188" fill="none" stroke="#1B2B2A" strokeWidth="4" strokeLinecap="round" /></svg>
                            <svg className="ly" viewBox="0 0 280 340" style={{ "--z": "20px" } as CSSProperties} aria-hidden="true"><g className="arm"><path d="M214 276C240 268 258 244 262 214" fill="none" stroke="#12403B" strokeWidth="36" strokeLinecap="round" /><circle cx="262" cy="196" r="18" fill="#C98B62" /></g><g transform="translate(62 280) scale(.5)"><path d="M32 4H57Q60 4 60 7V32A28 28 0 0 1 32 60H7Q4 60 4 57V32A28 28 0 0 1 32 4Z" fill="#BFE3DA" /><path d="M18 46C25 38 33 30 42 22" fill="none" stroke="#12403B" strokeWidth="5" strokeLinecap="round" /></g></svg>
                        </div>
                    </div>
                </div>
                <div className="bubble" role="note">
                    <span className="eyebrow">Review tip</span>
                    <h3>Looking for your next visit? <em>Start with the date.</em></h3>
                    <p>
                        Open the cited page and compare the date with the one in your discharge summary. If they differ, flag the instruction for clarification.
                    </p>
                </div>
            </div>
        </section>
    );
}