"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { ctaVariants } from "@/components/landing/cta";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const links = [
    { id: "why-healia", label: "Why Healia" },
    { id: "how-it-works", label: "How it works" },
    { id: "integrity", label: "Source review" },
    { id: "for-patients", label: "For patients" },
];

const mobileLinks = [
    links[0],
    links[1],
    links[2],
    { id: "languages", label: "In your language" },
    links[3],
    { id: "boundaries", label: "Clinical boundaries" },
];

export function Navbar() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState<string | null>(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Underline the link for the section currently in view (home page only).
    useEffect(() => {
        if (pathname !== "/") return;
        const sections = links
            .map((l) => document.getElementById(l.id))
            .filter((el): el is HTMLElement => el !== null);
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: "-45% 0px -50% 0px" },
        );
        sections.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, [pathname]);

    return (
        <header className="nav-frame">
            <nav className={cn("nav-capsule", scrolled && "scrolled")} aria-label="Main navigation">
                <Link className="brand" href="/" aria-label="Healia home">
                    <Logo />
                </Link>

                <div className="nav-links">
                    {links.map((l) => (
                        <Link key={l.id} href={`/#${l.id}`} className={cn(active === l.id && "active")}>
                            {l.label}
                        </Link>
                    ))}
                </div>

                <div className="nav-actions">
                    <Link className="nav-signin" href="/login">
                        Sign in
                    </Link>
                    <Link className={cn(ctaVariants({ size: "sm" }), "max-[520px]:px-3 max-[380px]:[&_svg]:hidden")} href="/register">
                        Create account <ArrowRight aria-hidden="true" />
                    </Link>
                    <button
                        type="button"
                        className="menu-toggle"
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={open ? "Close menu" : "Open menu"}
                        onClick={() => setOpen((v) => !v)}
                    >
                        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                    </button>
                </div>
            </nav>

            <div className={cn("mobile-menu", open && "open")} id="mobile-menu">
                <Link className="mobile-signin" href="/login" onClick={() => setOpen(false)}>Sign in</Link>
                {mobileLinks.map((l) => (
                    <Link key={l.id} href={`/#${l.id}`} onClick={() => setOpen(false)}>
                        {l.label}
                    </Link>
                ))}
            </div>
        </header>
    );
}
