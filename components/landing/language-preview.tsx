"use client";

import { useState } from "react";

const translations = {
      en: { text: 'Your document says to return to the outpatient clinic on 14/11/2026.', label: 'Example · English', cls: '' },
      bn: { text: 'আপনার নথিতে 14/11/2026 তারিখে আউটপেশেন্ট ক্লিনিকে আবার যেতে বলা হয়েছে।', label: 'উদাহরণ · বাংলা', cls: 'bengali' },
      hi: { text: 'आपके दस्तावेज़ में 14/11/2026 को आउटपेशेंट क्लिनिक में दोबारा जाने को कहा गया है।', label: 'उदाहरण · हिन्दी', cls: 'hindi' }
    } as const;

type Lang = keyof typeof translations;

export function LanguagePreview() {
    const [lang, setLang] = useState<Lang>("en");
    const t = translations[lang];

    return (
        <div className="language-card">
            <div className="language-card-head">
                <strong>Follow-up example</strong>
                <label className="sr-only" htmlFor="language-select">
                    Choose preview language
                </label>
                <select
                    className="language-select"
                    id="language-select"
                    value={lang}
                    onChange={(e) => setLang(e.target.value as Lang)}
                >
                    <option value="en">English</option>
                    <option value="bn">বাংলা</option>
                    <option value="hi">हिन्दी</option>
                </select>
            </div>
            <div className="translation-block">
                <small lang={lang}>{t.label}</small>
                <p lang={lang} className={t.cls}>
                    {t.text}
                </p>
            </div>
            <div className="source-note">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="M12 8v4M12 16h.01" /></svg>
                <span>
                    Original wording: “Review at outpatient clinic on 14/11/2026.”
                </span>
            </div>
        </div>
    );
}