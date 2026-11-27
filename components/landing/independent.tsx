export function Independent() {
    return (
        <section className="independent-section" id="for-patients" aria-labelledby="independent-title">
            <div className="wrap">
                <div className="independent-panel">
                    <div>
                        <span className="eyebrow">For patients</span>
                        <h2 id="independent-title">Manage your paperwork <em>on your own.</em></h2>
                        <p className="copy">You can set up your account, review your papers and organise follow-ups without inviting a caregiver.</p>
                        <p className="caregiver-note">If a detail needs clarification, you can save your clinic’s contact information in your profile and find it again during review.</p>
                    </div>
                    <div className="independent-points">
                        <div className="independent-point"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 6" /></svg><div><strong>Set your preferences</strong><span>Choose the name and explanation language you prefer.</span></div></div>
                        <div className="independent-point"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 6" /></svg><div><strong>Return to the original</strong><span>Open a document from your library whenever you need the exact wording.</span></div></div>
                        <div className="independent-point"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 6" /></svg><div><strong>Track a follow-up</strong><span>Mark a dated follow-up task complete in your care plan.</span></div></div>
                    </div>
                </div>
            </div>
        </section>
    );
}