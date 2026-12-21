/**
 * Privacy gate for future marketing integrations.
 * Do not add a Meta loader to the shared site layout: the site's subject is
 * medical rights, and an SPA can retain third-party scripts on later routes.
 * Approval must happen in code, not in Sanity. No route is approved today.
 */
export const EXISTING_META_PIXEL_ID = "774455867193130";
export const META_RUNTIME_REVIEW_APPROVED = false;
export const META_APPROVED_PATHS: readonly string[] = Object.freeze([]);
export const MARKETING_CONSENT_KEY = "daniella-hadar-marketing-consent-v1";
export const MARKETING_CONSENT_VERSION = 1;
export const MARKETING_CONSENT_MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000;

export type MarketingChoice = "granted" | "denied";
export type MarketingConsent = { version: number; choice: MarketingChoice; decidedAt: number };

export function resolveMetaPixelId(value?: unknown): string | null {
  if (value === undefined || value === null || value === "") return EXISTING_META_PIXEL_ID;
  return typeof value === "string" && /^\d{10,20}$/.test(value) ? value : null;
}

export function isMetaRouteApproved(pathname: string): boolean {
  return META_RUNTIME_REVIEW_APPROVED && META_APPROVED_PATHS.includes(pathname);
}

export function canOfferMetaConsent(input: {
  pathname: string;
  requested: boolean;
  pixelId?: unknown;
}): boolean {
  return input.requested === true && resolveMetaPixelId(input.pixelId) !== null && isMetaRouteApproved(input.pathname);
}

export function parseMarketingConsent(raw: string | null, now = Date.now()): MarketingConsent | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw);
    if (
      value?.version !== MARKETING_CONSENT_VERSION ||
      (value.choice !== "granted" && value.choice !== "denied") ||
      typeof value.decidedAt !== "number" ||
      !Number.isFinite(value.decidedAt) ||
      value.decidedAt > now ||
      now - value.decidedAt >= MARKETING_CONSENT_MAX_AGE_MS
    ) return null;
    return { version: value.version, choice: value.choice, decidedAt: value.decidedAt };
  } catch {
    return null;
  }
}

export function createMarketingConsent(choice: MarketingChoice, now = Date.now()): MarketingConsent {
  return { version: MARKETING_CONSENT_VERSION, choice, decidedAt: now };
}

/** Necessary but not sufficient for future activation; no Meta SDK is loaded by this release. */
export function hasMarketingPermission(input: {
  pathname: string;
  requested: boolean;
  pixelId?: unknown;
  consent: MarketingConsent | null;
  now?: number;
}): boolean {
  const consent = parseMarketingConsent(input.consent ? JSON.stringify(input.consent) : null, input.now);
  return canOfferMetaConsent(input) && consent?.choice === "granted";
}
