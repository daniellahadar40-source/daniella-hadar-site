"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { pick } from "@/lib/i18n/ui";
import {
  canOfferMetaConsent,
  createMarketingConsent,
  MARKETING_CONSENT_KEY,
  parseMarketingConsent,
  type MarketingChoice,
  type MarketingConsent,
} from "@/lib/marketing-privacy";

type ConsentContextValue = {
  ready: boolean;
  eligible: boolean;
  consent: MarketingConsent | null;
  choose: (choice: MarketingChoice) => void;
  reset: () => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

function useMarketingConsent() {
  const context = useContext(ConsentContext);
  if (!context) throw new Error("MarketingConsentProvider is required");
  return context;
}

function readPreference() {
  try {
    return parseMarketingConsent(window.localStorage.getItem(MARKETING_CONSENT_KEY));
  } catch {
    return null;
  }
}

export function MarketingConsentProvider({
  children,
  pixelId,
  requested,
}: {
  children: ReactNode;
  pixelId?: string;
  requested: boolean;
}) {
  const pathname = usePathname() ?? "";
  const [consent, setConsent] = useState<MarketingConsent | null>(null);
  const [ready, setReady] = useState(false);
  // CMS settings cannot override the hard-coded approval gate. No route is
  // eligible at present. No SDK, pixel request, or third-party script exists.
  const eligible = canOfferMetaConsent({ pathname, requested, pixelId });

  useEffect(() => {
    setConsent(readPreference());
    setReady(true);
    const onStorage = (event: StorageEvent) => {
      if (event.key === MARKETING_CONSENT_KEY || event.key === null) setConsent(readPreference());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function choose(choice: MarketingChoice) {
    // Do not collect a prospective approval while marketing is unavailable.
    if (choice === "granted" && !eligible) return;
    const next = createMarketingConsent(choice);
    setConsent(next);
    try {
      window.localStorage.setItem(MARKETING_CONSENT_KEY, JSON.stringify(next));
    } catch {
      // The preference applies in this tab only if storage is unavailable.
    }
  }

  function reset() {
    setConsent(null);
    try {
      window.localStorage.removeItem(MARKETING_CONSENT_KEY);
    } catch {
      // Default remains no consent.
    }
  }

  return (
    <ConsentContext.Provider value={{ ready, eligible, consent, choose, reset }}>
      {children}
      <MarketingConsentBanner />
    </ConsentContext.Provider>
  );
}

function MarketingConsentBanner() {
  const { lang } = useLanguage();
  const { ready, eligible, consent, choose } = useMarketingConsent();
  // Never show a misleading opt-in where marketing is not actually available.
  if (!ready || !eligible || consent) return null;

  return (
    <section aria-label={pick({ he: "בחירת פרטיות", en: "Privacy choice" }, lang)}
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-card border border-ink/15 bg-white p-5 shadow-xl sm:p-6">
      <h2 className="font-serif text-lg text-ink">{pick({ he: "העדפות מדידה שיווקית", en: "Marketing measurement preferences" }, lang)}</h2>
      <p className="mt-2 text-sm text-ink/85">{pick({
        he: "מדידה שיווקית באמצעות Meta היא אופציונלית ואינה משפיעה על הגישה לאתר. ניתן לסרב או לשנות את הבחירה בכל עת.",
        en: "Marketing measurement using Meta is optional and does not affect site access. You can refuse or change your choice at any time.",
      }, lang)}{" "}<Link href="/privacy-policy#marketing-preferences" className="font-semibold underline">{pick({ he: "מדיניות פרטיות", en: "Privacy policy" }, lang)}</Link></p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => choose("denied")} className="rounded-card border border-smoked-blue px-4 py-2 font-semibold text-smoked-blue">{pick({ he: "לא מסכימ/ה", en: "Decline" }, lang)}</button>
        <button type="button" onClick={() => choose("granted")} className="rounded-card border border-smoked-blue px-4 py-2 font-semibold text-smoked-blue">{pick({ he: "מסכימ/ה", en: "Accept" }, lang)}</button>
      </div>
    </section>
  );
}

export function MarketingPrivacyControls() {
  const { lang } = useLanguage();
  const { ready, eligible, consent, choose, reset } = useMarketingConsent();
  return (
    <section id="marketing-preferences" aria-labelledby="marketing-preferences-title" className="mt-8 scroll-mt-24 rounded-card border border-ink/15 bg-white p-5 sm:p-6">
      <h2 id="marketing-preferences-title" className="font-serif text-xl text-ink">{pick({ he: "ניהול העדפות פרטיות", en: "Manage privacy preferences" }, lang)}</h2>
      <p className="mt-2 text-sm text-ink/85">{pick({
        he: "נכון לעכשיו מדידה שיווקית באמצעות Meta אינה פעילה באף עמוד באתר. אין צורך לאשר מעקב כדי להשתמש באתר.",
        en: "Meta marketing measurement is currently inactive on every page. You do not need to accept tracking to use the site.",
      }, lang)}</p>
      {ready && (
        <>
          <p role="status" className="mt-3 text-sm font-semibold text-ink">
            {consent?.choice === "denied"
              ? pick({ he: "העדפה: ללא מעקב שיווקי", en: "Preference: no marketing tracking" }, lang)
              : eligible && consent?.choice === "granted"
                ? pick({ he: "העדפה: אישור מדידה שיווקית", en: "Preference: marketing measurement accepted" }, lang)
                : pick({ he: "לא ניתנה הסכמה למעקב", en: "No tracking consent granted" }, lang)}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={() => choose("denied")} className="rounded-card border border-smoked-blue px-4 py-2 text-sm font-semibold text-smoked-blue">{pick({ he: "סרב/י או בטל/י הסכמה", en: "Decline or withdraw consent" }, lang)}</button>
            {eligible && (
              <button type="button" onClick={() => choose("granted")} className="rounded-card border border-smoked-blue px-4 py-2 text-sm font-semibold text-smoked-blue">{pick({ he: "אשר/י", en: "Accept" }, lang)}</button>
            )}
            {consent && (
              <button type="button" onClick={reset} className="px-3 py-2 text-sm font-semibold text-smoked-blue underline">{pick({ he: "איפוס הבחירה", en: "Reset choice" }, lang)}</button>
            )}
          </div>
        </>
      )}
    </section>
  );
}
