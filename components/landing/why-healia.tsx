export function WhyHealia() {
    return (
        <section className="section" id="why-healia" aria-labelledby="why-title">
            <div className="wrap">
                <div className="section-head">
                    <span className="eyebrow">After discharge</span>
                    <h2 id="why-title">One hospital stay. <em>Several sets of instructions.</em></h2>
                    <p>A discharge summary may give the date of your next visit while a separate report lists the test to bring. At home, you need to find both.</p>
                </div>
                <div className="problem-grid">
                    <article className="problem-card">
                        <div className="problem-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8M8 17h6" /></svg></div>
                        <h3>Separate documents</h3>
                        <p>Keep your discharge summary, prescription and reports in the same document library.</p>
                    </article>
                    <article className="problem-card">
                        <div className="problem-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="m5 8 4 4-4 4M12 16h7" /><path d="M3 3h18v18H3z" opacity=".3" /></svg></div>
                        <h3>Unfamiliar wording</h3>
                        <p>You may prefer to read in Bengali or Hindi even when your discharge papers are in English.</p>
                    </article>
                    <article className="problem-card">
                        <div className="problem-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16v16H4z" /><path d="M8 8h8M8 12h5M8 16h7" /><path d="m16 12 2 2 3-4" /></svg></div>
                        <h3>Dates buried in the text</h3>
                        <p>A date can be easy to miss in a paragraph. Healia shows the date beside the words it came from.</p>
                    </article>
                    <article className="problem-card">
                        <div className="problem-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 9v4M12 17h.01" /><path d="M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0Z" /></svg></div>
                        <h3>Details that disagree</h3>
                        <p>If two papers give different dates for the same visit, Healia flags them so you can check with your clinic.</p>
                    </article>
                </div>
            </div>
        </section>
    );
}