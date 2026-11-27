export function HowItWorks() {
    return (
        <section className="section how" id="how-it-works" aria-labelledby="how-title">
            <div className="wrap">
                <div className="section-head">
                    <span className="eyebrow">How it works</span>
                    <h2 id="how-title">From hospital papers <em>to a plan for home.</em></h2>
                    <p>Start with a document from your care team. You decide which instructions match what they wrote.</p>
                </div>
                <div className="steps">
                    <article className="step">
                        <div className="step-top"><span className="step-number">01 / Upload</span><span className="step-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 16V4m-4 4 4-4 4 4" /><path d="M4 16v4h16v-4" /></svg></span></div>
                        <h3>Upload a document</h3>
                        <p>Choose a PDF, JPG or PNG of your discharge summary, prescription or report.</p>
                        <span className="step-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
                    </article>
                    <article className="step">
                        <div className="step-top"><span className="step-number">02 / Review</span><span className="step-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 4h18v16H3z" /><path d="M7 8h5M7 12h10M7 16h7" /><path d="m16 7 2 2 3-3" /></svg></span></div>
                        <h3>Review the wording</h3>
                        <p>Compare each instruction with the passage on the original page. Mark anything that needs clarification.</p>
                        <span className="step-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
                    </article>
                    <article className="step">
                        <div className="step-top"><span className="step-number">03 / Understand</span><span className="step-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 18h.01M9.1 9a3 3 0 1 1 5.8 1c-.8 1-2.9 1.4-2.9 3" /><circle cx="12" cy="12" r="10" /></svg></span></div>
                        <h3>Choose your language</h3>
                        <p>Read a plain-language explanation of an instruction you’ve confirmed. The original wording stays alongside it.</p>
                        <span className="step-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
                    </article>
                    <article className="step">
                        <div className="step-top"><span className="step-number">04 / Organise</span><span className="step-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M8 6h13M8 12h13M8 18h13" /><path d="m3 6 1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2" /></svg></span></div>
                        <h3>Build your care plan</h3>
                        <p>Return to your reviewed instructions and see which follow-ups have a documented date.</p>
                        <span className="step-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
                    </article>
                </div>
                <p className="section-footnote">Only a date written in the document becomes a dated task. If the paper says “in two weeks”, Healia keeps those words rather than choosing a calendar date.</p>
            </div>
        </section>
    );
}