export function Integrity() {
    return (
        <section className="integrity-section" id="integrity" aria-labelledby="integrity-title">
            <div className="wrap">
                <div className="integrity-panel">
                    <div>
                        <span className="eyebrow">Source review</span>
                        <h2 id="integrity-title">Check each detail <em>against the original.</em></h2>
                        <p className="lead">Healia uses AI to find instructions, then checks whether the quoted words appear on the cited page. If a scan is unreadable or two documents disagree, the detail stays out of your plan.</p>
                        <div className="integrity-rule">Confirming a match means the words were copied correctly. Only your treating clinician can tell you whether an instruction is still right for you.</div>
                    </div>
                    <div className="evidence-demo" aria-label="Illustrative evidence status examples">
                        <div className="evidence-row">
                            <div className="evidence-copy"><strong>Follow-up date found</strong><span>Discharge summary · Page 2</span></div>
                            <span className="status matched">✓ Found in document</span>
                        </div>
                        <div className="evidence-row">
                            <div className="evidence-copy"><strong>Part of the scan is unreadable</strong><span>The full instruction cannot be read</span></div>
                            <span className="status unreadable">◉ Can’t be read clearly</span>
                        </div>
                        <div className="evidence-row">
                            <div className="evidence-copy"><strong>Follow-up dates disagree</strong><span>Ask the clinic which date to use</span></div>
                            <span className="status blocked">⚠ Blocked</span>
                        </div>
                        <div className="evidence-caption">Examples from fictional discharge papers</div>
                    </div>
                </div>
            </div>
        </section>
    );
}