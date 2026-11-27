import Link from "next/link";
import { Logo } from "./logo";

const links = [
    { id: "why-healia", label: "Why Healia" },
    { id: "how-it-works", label: "How it works" },
    { id: "integrity", label: "Source review" },
    { id: "boundaries", label: "Clinical boundaries" },
];

export function Footer() {
    return (
        <footer>
            <div className="wrap">
                <div className="footer-top">
                    <Link className="brand" href="/" aria-label="Healia home">
                        <Logo variant="dark" />
                    </Link>
                    <nav className="footer-nav" aria-label="Footer navigation">
                        {links.map((l) => (
                            <Link key={l.id} href={`/#${l.id}`}>
                                {l.label}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div className="footer-bottom">
                    <p>© 2026 Healia.</p>
                    <p>
                        For questions about your care, refer to your original instructions and contact your treating clinician.
                    </p>
                </div>
            </div>
        </footer>
    );
}