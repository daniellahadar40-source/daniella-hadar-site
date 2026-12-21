import test from "node:test";
import assert from "node:assert/strict";
import {
  EXISTING_META_PIXEL_ID,
  META_APPROVED_PATHS,
  META_RUNTIME_REVIEW_APPROVED,
  MARKETING_CONSENT_MAX_AGE_MS,
  MARKETING_CONSENT_VERSION,
  resolveMetaPixelId,
  isMetaRouteApproved,
  canOfferMetaConsent,
  parseMarketingConsent,
  createMarketingConsent,
  hasMarketingPermission,
} from "../src/lib/marketing-privacy.ts";

const now = 1_800_000_000_000;
const granted = createMarketingConsent("granted", now);
const opts = { requested: true, pixelId: EXISTING_META_PIXEL_ID, consent: granted, now };

test("existing supplied pixel ID; no new pixel; invalid CMS data fails closed", () => {
  assert.equal(EXISTING_META_PIXEL_ID, "774455867193130");
  assert.equal(resolveMetaPixelId(), EXISTING_META_PIXEL_ID);
  assert.equal(resolveMetaPixelId(""), EXISTING_META_PIXEL_ID);
  assert.equal(resolveMetaPixelId("123"), null);
  assert.equal(resolveMetaPixelId("1234567890<script>"), null);
  assert.equal(resolveMetaPixelId(774455867193130), null);
});

test("no current or unknown page can become eligible even when CMS requests activation", () => {
  assert.equal(META_RUNTIME_REVIEW_APPROVED, false);
  assert.equal(META_APPROVED_PATHS.length, 0);
  for (const pathname of [
    "/", "/about", "/courses", "/courses/example", "/knowledge", "/knowledge/example",
    "/testimonials", "/contact", "/privacy-policy", "/accessibility-statement",
    "/studio", "/studio/desk", "/api/webhooks/tally", "/missing",
    "/?condition=example", "/courses/example#details",
  ]) {
    assert.equal(isMetaRouteApproved(pathname), false, pathname);
    assert.equal(canOfferMetaConsent({ ...opts, pathname }), false, pathname);
    assert.equal(hasMarketingPermission({ ...opts, pathname }), false, pathname);
  }
});

test("consent must be explicit, valid, current and versioned", () => {
  assert.equal(parseMarketingConsent(null, now), null);
  assert.equal(parseMarketingConsent("invalid", now), null);
  assert.equal(parseMarketingConsent('{"choice":"granted"}', now), null);
  assert.equal(parseMarketingConsent(JSON.stringify({ ...granted, version: 999 }), now), null);
  assert.equal(parseMarketingConsent(JSON.stringify({ ...granted, decidedAt: now + 1 }), now), null);
  assert.equal(parseMarketingConsent(JSON.stringify(granted), now + MARKETING_CONSENT_MAX_AGE_MS), null);
  assert.deepEqual(parseMarketingConsent(JSON.stringify(granted), now), {
    version: MARKETING_CONSENT_VERSION, choice: "granted", decidedAt: now,
  });
  assert.equal(parseMarketingConsent(JSON.stringify(createMarketingConsent("denied", now)), now)?.choice, "denied");
});

test("previous consent, denial, refusal and absent consent never override the route gate", () => {
  for (const consent of [null, granted, createMarketingConsent("denied", now)]) {
    assert.equal(hasMarketingPermission({ ...opts, pathname: "/", consent }), false);
  }
  assert.equal(hasMarketingPermission({ ...opts, pathname: "/", requested: false }), false);
});

import { readFileSync } from "node:fs";

test("shared layout and consent UI do not install a Meta tracker", () => {
  for (const path of ["../src/app/(site)/layout.tsx", "../src/components/MarketingPrivacyControls.tsx"]) {
    const content = readFileSync(new URL(path, import.meta.url), "utf8");
    assert.doesNotMatch(content, /connect\.facebook\.net|facebook\.com\/tr|\bfbq\s*\(|<script\b/i, path);
  }
});

test("webhook no longer logs raw lead or external error payload", () => {
  const content = readFileSync(new URL("../src/app/api/webhooks/tally/route.ts", import.meta.url), "utf8");
  assert.doesNotMatch(content, /console\.\w+\([^\n]*(?:,\s*lead|,\s*error)\s*\)/);
});
