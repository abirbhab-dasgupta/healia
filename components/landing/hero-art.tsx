"use client";

import { useEffect, useRef, type ComponentProps } from "react";

/** Wraps the 3D prescription visual. Tilts toward the pointer while it is over the hero. */
export function HeroArt({ children, ...props }: ComponentProps<"div">) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const art = ref.current;
        const hero = art?.closest<HTMLElement>(".hero");
        if (!art || !hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const move = (e: PointerEvent) => {
            const r = art.getBoundingClientRect();
            const x = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
            const y = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
            art.style.setProperty("--ry", `${Math.max(-14, Math.min(14, x * 26))}deg`);
            art.style.setProperty("--rx", `${Math.max(-9, Math.min(9, -y * 18))}deg`);
        };
        const leave = () => {
            art.style.removeProperty("--ry");
            art.style.removeProperty("--rx");
        };
        hero.addEventListener("pointermove", move);
        hero.addEventListener("pointerleave", leave);
        return () => {
            hero.removeEventListener("pointermove", move);
            hero.removeEventListener("pointerleave", leave);
        };
    }, []);

    return (
        <div ref={ref} className="hero-art" {...props}>
            {children}
        </div>
    );
}