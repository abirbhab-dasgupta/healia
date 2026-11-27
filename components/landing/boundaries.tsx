export function Boundaries() {
    return (
        <section className="boundaries" id="boundaries" aria-labelledby="boundaries-title">
            <div className="wrap">
                <div className="section-head">
                    <span className="eyebrow">Clinical boundaries</span>
                    <h2 id="boundaries-title">Where Healia helps, <em>and when to call your clinic.</em></h2>
                    <p>Use Healia to revisit instructions you’ve already received. Questions about symptoms, treatment or a change in your condition belong with your care team.</p>
                </div>
                <div className="boundary-grid">
                    <article className="boundary-card">
                        <div className="symbol"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6M10 22h4M8 14c-1.2-.9-2-2.3-2-4a6 6 0 1 1 12 0c0 1.7-.8 3.1-2 4-.7.5-1 1.1-1 2h-6c0-.9-.3-1.5-1-2Z" /></svg></div>
                        <h3>Symptoms and diagnoses</h3>
                        <p>Your clinician assesses symptoms and makes treatment decisions. Healia explains what is already on the page.</p>
                    </article>
                    <article className="boundary-card">
                        <div className="symbol"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16M7 4v6M17 4v6M6 13h12M8 17h8" /><path d="m5 3 14 18" opacity=".45" /></svg></div>
                        <h3>Medication questions</h3>
                        <p>Medicine details stay as written. Ask your clinician about an unclear dose or whether to start, stop or change a medicine.</p>
                    </article>
                    <article className="boundary-card">
                        <div className="symbol"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 9v4M12 17h.01" /><path d="M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0Z" /></svg></div>
                        <h3>Emergency care</h3>
                        <p>Healia cannot monitor your condition, assess an emergency or arrange urgent care.</p>
                    </article>
                </div>
                <div className="safety-callout"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 9v4M12 17h.01" /><path d="M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0Z" /></svg><span>For emergency help, contact your local emergency service or go to the nearest hospital.</span></div>
            </div>
        </section>
    );
}