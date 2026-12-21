"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  canOfferMetaConsent,
  MARKETING_CONSENT_KEY,
  parseMarketingConsent,
  resolveMetaPixelId,
  serializeMarketingConsent,
  type MarketingChoice,
} from "@/lib/marketing-privacy";

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded: boolean;
  version: string;
  push: Fbq;
};

declare global {
  interface Window { fbq?: Fbq; _fbq?: Fbq }
}

type ConsentContextValue = {
  ready: boolean;
  eligible: boolean;
  consent: MarketingChoice | null;
  choose: (choice: MarketingChoice) => void;
  openPreferences: () => void;
};

const ConsentContext = createContext<ConsentContextValue>({
  ready: false, eligible: false, consent: null, choose: () => {}, openPreferences: () => {},
});

const buttonClass = "rounded-full px-5 py-2.5 text-sm font-semibold transition";

export function MarketingPrivacyProvider({
  children, pixelId, requested = false, previewEnabled = false,
}: {
  children: ReactNode;
  pixelId?: string | null;
  requested?: boolean;
  previewEnabled?: boolean;
}) {
  const pathname = usePathname();
  const isEnglish = Boolean(pathname?.startsWith("/en"));
  const resolvedPixelId = resolveMetaPixelId(pixelId);
  const eligible = canOfferMetaConsent({ pathname, requested, pixelId: resolvedPixelId, previewEnabled });
  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState<MarketingChoice | null>(null);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const initializedPixelId = useRef<string | null>(null);
  const lastPageViewPath = useRef<string | null>(null);

  useEffect(() => {
    try { setConsent(parseMarketingConsent(window.localStorage.getItem(MARKETING_CONSENT_KEY))?.choice ?? null); } catch { setConsent(null); }
    setReady(true);
    const openFromHash = () => { if (window.location.hash === "#marketing-preferences") setPreferencesOpen(true); };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  const choose = useCallback((choice: MarketingChoice) => {
    setConsent(choice);
    try { window.localStorage.setItem(MARKETING_CONSENT_KEY, serializeMarketingConsent(choice)); } catch {}
    if (choice === "denied") {
      lastPageViewPath.current = null;
      try { window.fbq?.("consent", "revoke"); } catch {}
      document.documentElement.dataset.metaPixelState = "denied";
    }
    setPreferencesOpen(false);
  }, []);

  const openPreferences = useCallback(() => setPreferencesOpen(true), []);

  // The Meta SDK is created and loaded only here: Preview-gated, after an
  // explicit grant. PageView is the only event, with no custom parameters.
  // Internal route changes send one further PageView per pathname, also
  // only while consent remains granted. Revoking consent stops later sends
  // in this app and calls fbq consent revoke when the SDK already loaded.
  useEffect(() => {
    if (!ready) return;
    if (!eligible || consent !== "granted" || !resolvedPixelId) {
      if (eligible && consent === "denied") document.documentElement.dataset.metaPixelState = "denied";
      else if (eligible && consent === null) document.documentElement.dataset.metaPixelState = "awaiting-consent";
      else document.documentElement.dataset.metaPixelState = "disabled";
      return;
    }
    const currentPath = pathname ?? "/";
    if (lastPageViewPath.current === currentPath && initializedPixelId.current === resolvedPixelId) return;
    if (!window.fbq) {
      const fbq = ((...args: unknown[]) => {
        if (fbq.callMethod) fbq.callMethod(...args); else fbq.queue.push(args);
      }) as Fbq;
      fbq.queue = []; fbq.loaded = true; fbq.version = "2.0"; fbq.push = fbq;
      window.fbq = fbq; window._fbq = fbq;
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      script.dataset.metaPixelSdk = "true";
      document.head.appendChild(script);
    }
    const fbq = window.fbq;
    if (initializedPixelId.current !== resolvedPixelId) {
      fbq("set", "autoConfig", false, resolvedPixelId);
      fbq("consent", "grant");
      fbq("init", resolvedPixelId);
      initializedPixelId.current = resolvedPixelId;
    }
    fbq("trackSingle", resolvedPixelId, "PageView");
    lastPageViewPath.current = currentPath;
    document.documentElement.dataset.metaPixelState = "pageview-sent";
  }, [ready, eligible, consent, resolvedPixelId, pathname]);

  const value = useMemo(() => ({ ready, eligible, consent, choose, openPreferences }), [ready, eligible, consent, choose, openPreferences]);
  const t = isEnglish ? {
    title: "Preview only: Meta measurement", body: "This is a preview version for owner approval. Only if you agree will Meta Pixel load and send a PageView only, with no custom parameters and no medical or form information. You may decline; nothing will load.", grant: "I agree", deny: "I decline", preferences: "Privacy preferences", policy: "Privacy policy", status: "Current choice", granted: "Agreed", denied: "Declined", undecided: "Not chosen yet", close: "Close",
  } : {
    title: "גרסת בדיקה בלבד: מדידה של Meta", body: "זוהי גרסת Preview לאישור הבעלים. רק אם תאשרו ייטען Meta Pixel ויישלח אירוע PageView בלבד, בלי פרמטרים מותאמים ובלי מידע רפואי או פרטי טפסים. אפשר לסרב; במקרה כזה לא ייטען דבר.", grant: "אני מסכימ/ה", deny: "אני מסרב/ת", preferences: "העדפות פרטיות", policy: "מדיניות פרטיות", status: "הבחירה הנוכחית", granted: "אושר", denied: "סורב", undecided: "טרם נבחר", close: "סגירה",
  };

  return (
    <ConsentContext.Provider value={value}>
      {children}
      {eligible && ready && consent === null && !preferencesOpen ? (
        <section role="region" aria-label={t.title} data-meta-pixel-consent="banner" className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl rounded-3xl border border-black/10 bg-white p-5 shadow-2xl sm:inset-x-6">
          <h2 className="text-lg font-bold">{t.title}</h2>
          <p className="mt-2 text-sm leading-6">{t.body}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => choose("granted")} className={`${buttonClass} bg-black text-white`}>{t.grant}</button>
            <button type="button" onClick={() => choose("denied")} className={`${buttonClass} border border-black/20 bg-white`}>{t.deny}</button>
            <button type="button" onClick={openPreferences} className="text-sm font-semibold underline">{t.preferences}</button>
            <Link href={isEnglish ? "/en/privacy-policy" : "/privacy-policy"} className="text-sm underline">{t.policy}</Link>
          </div>
        </section>
      ) : null}
      {preferencesOpen ? (
        <div role="dialog" aria-modal="true" aria-label={t.preferences} className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-3 sm:items-center">
          <section className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="text-xl font-bold">{t.preferences}</h2>
            <p className="mt-3 text-sm leading-6">{eligible ? t.body : (isEnglish ? "Meta Pixel is not loaded in production. No marketing measurement choice is active." : "Meta Pixel אינו נטען בייצור. אין כרגע בחירת מדידה שיווקית פעילה.")}</p>
            <p className="mt-3 text-sm">{t.status}: <strong>{consent === "granted" ? t.granted : consent === "denied" ? t.denied : t.undecided}</strong></p>
            <div className="mt-5 flex flex-wrap gap-3">
              {eligible ? <button type="button" onClick={() => choose("granted")} className={`${buttonClass} bg-black text-white`}>{t.grant}</button> : null}
              {eligible ? <button type="button" onClick={() => choose("denied")} className={`${buttonClass} border border-black/20 bg-white`}>{t.deny}</button> : null}
              <button type="button" onClick={() => setPreferencesOpen(false)} className={`${buttonClass} bg-black/5`}>{t.close}</button>
            </div>
          </section>
        </div>
      ) : null}
    </ConsentContext.Provider>
  );
}

export function MarketingPrivacyPreferences() {
  const { ready, eligible, consent, choose, openPreferences } = useContext(ConsentContext);
  const pathname = usePathname();
  const isEnglish = Boolean(pathname?.startsWith("/en"));
  if (!ready) return null;
  return (
    <section id="marketing-preferences" className="mt-10 rounded-3xl border border-black/10 p-6">
      <h2 className="text-xl font-bold">{isEnglish ? "Privacy preferences" : "העדפות פרטיות"}</h2>
      <p className="mt-3 leading-7">{eligible
        ? (isEnglish ? "Preview only: Meta Pixel loads only after explicit agreement and sends PageView only. You can change or withdraw your choice here." : "בגרסת Preview בלבד: Meta Pixel נטען רק אחרי הסכמה מפורשת ושולח PageView בלבד. אפשר לשנות או לבטל את הבחירה כאן.")
        : (isEnglish ? "Meta Pixel is not loaded in production, so no marketing measurement choice is active." : "Meta Pixel אינו נטען בייצור, ולכן אין כרגע בחירת מדידה שיווקית פעילה.")}</p>
      {eligible ? (
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" onClick={() => choose("granted")} className={`${buttonClass} bg-black text-white`}>{isEnglish ? "I agree" : "אני מסכימ/ה"}</button>
          <button type="button" onClick={() => choose("denied")} className={`${buttonClass} border border-black/20 bg-white`}>{isEnglish ? "I decline / withdraw" : "אני מסרב/ת / מבטל/ת"}</button>
          <button type="button" onClick={openPreferences} className="text-sm font-semibold underline">{isEnglish ? "Open preferences" : "פתיחת העדפות"}</button>
          <span className="text-sm">{consent === "granted" ? (isEnglish ? "Current: agreed" : "נוכחי: אושר") : consent === "denied" ? (isEnglish ? "Current: declined" : "נוכחי: סורב") : (isEnglish ? "Current: not chosen" : "נוכחי: טרם נבחר")}</span>
        </div>
      ) : null}
    </section>
  );
}
export { MarketingPrivacyProvider as MarketingConsentProvider };
export { MarketingPrivacyPreferences as MarketingPrivacyControls };
