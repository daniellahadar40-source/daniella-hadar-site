/**
 * Privacy gate for the Meta Pixel.
 *
 * Production stays default-deny: META_RUNTIME_REVIEW_APPROVED is false and
 * META_APPROVED_PATHS is empty, so merging this branch does not load the
 * pixel in production. The only enabled path is an explicit Vercel Preview
 * flag passed from the server layout (previewEnabled), used solely so the
 * owner can review the full consent + PageView flow before any separate
 * production approval. Approval must happen in code, not in Sanity alone.
 */
export const EXISTING_META_PIXEL_ID = "774455867193130";
export const META_RUNTIME_REVIEW_APPROVED = false;
export const META_APPROVED_PATHS: readonly string[] = [];
export const MARKETING_CONSENT_KEY = "daniella-marketing-consent";
export const MARKETING_CONSENT_VERSION = 1;
export const MARKETING_CONSENT_MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000;

export type MarketingChoice = "granted" | "denied";
export type MarketingConsent = { version: number; choice: MarketingChoice; updatedAt: number };

export function resolveMetaPixelId(value?: unknown): string | null {
  if (value === undefined || value === null || value === "") return EXISTING_META_PIXEL_ID;
  return typeof value === "string" && /^\d{10,20}$/.test(value.trim()) ? value.trim() : null;
}

export function isMetaRouteApproved(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  return META_APPROVED_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

export function canOfferMetaConsent(input: {
  pathname: string | null | undefined;
  requested: boolean;
  pixelId?: unknown;
  previewEnabled?: boolean;
}): boolean {
  if (!resolveMetaPixelId(input.pixelId)) return false;
  if (input.previewEnabled) return true;
  return Boolean(input.requested && META_RUNTIME_REVIEW_APPROVED && isMetaRouteApproved(input.pathname));
}

export function serializeMarketingConsent(choice: MarketingChoice, now = Date.now()): string {
  return JSON.stringify({ version: MARKETING_CONSENT_VERSION, choice, updatedAt: now });
}

export function parseMarketingConsent(raw: string | null | undefined, now = Date.now()): MarketingConsent | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<MarketingConsent>;
    if (value.version !== MARKETING_CONSENT_VERSION) return null;
    if (value.choice !== "granted" && value.choice !== "denied") return null;
    if (typeof value.updatedAt !== "number" || !Number.isFinite(value.updatedAt)) return null;
    if (now - value.updatedAt > MARKETING_CONSENT_MAX_AGE_MS) return null;
    return { version: value.version, choice: value.choice, updatedAt: value.updatedAt };
  } catch {
    return null;
  }
}

export function isMarketingConsentCurrent(consent: MarketingConsent | null | undefined, now = Date.now()): boolean {
  return Boolean(consent && consent.version === MARKETING_CONSENT_VERSION && now - consent.updatedAt <= MARKETING_CONSENT_MAX_AGE_MS);
}
