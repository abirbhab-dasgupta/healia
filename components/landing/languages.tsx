import { LanguagePreview } from "./language-preview";

export function Languages() {
    return (
        <section className="language-section" id="languages" aria-labelledby="language-title">
            <div className="wrap language-grid">
                <div>
                    <span className="eyebrow">Language options</span>
                    <h2 id="language-title">Read your instructions <em>in a familiar language.</em></h2>
                    <p className="language-copy">Choose English, Bengali or Hindi. This example shows how the same follow-up date appears in each language.</p>
                </div>
                <LanguagePreview />
            </div>
        </section>
    );
}