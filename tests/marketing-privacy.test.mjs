import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  EXISTING_META_PIXEL_ID, META_APPROVED_PATHS, META_RUNTIME_REVIEW_APPROVED,
  MARKETING_CONSENT_MAX_AGE_MS, MARKETING_CONSENT_VERSION,
  resolveMetaPixelId, isMetaRouteApproved, canOfferMetaConsent,
  parseMarketingConsent, createMarketingConsent, hasMarketingPermission,
} from "../src/lib/marketing-privacy.ts";

const now = 1_800_000_000_000;
const granted = createMarketingConsent("granted", now);
const denied = createMarketingConsent("denied", now);
const opts = { requested: true, pixelId: EXISTING_META_PIXEL_ID, consent: granted, now };

test("existing supplied pixel ID; production remains default-deny", () => {
  assert.equal(EXISTING_META_PIXEL_ID, "774455867193130");
  assert.equal(META_RUNTIME_REVIEW_APPROVED, false);
  assert.deepEqual([...META_APPROVED_PATHS], []);
  assert.equal(resolveMetaPixelId(), EXISTING_META_PIXEL_ID);
  assert.equal(resolveMetaPixelId("774455867193130"), EXISTING_META_PIXEL_ID);
  assert.equal(resolveMetaPixelId("bad"), null);
  assert.equal(isMetaRouteApproved("/"), false);
  assert.equal(canOfferMetaConsent({ ...opts, pathname: "/" }), false);
  assert.equal(hasMarketingPermission({ ...opts, pathname: "/" }), false);
});

test("preview gate offers consent, but permission still requires a grant", () => {
  assert.equal(canOfferMetaConsent({ ...opts, pathname: "/", previewEnabled: true }), true);
  assert.equal(hasMarketingPermission({ ...opts, pathname: "/", previewEnabled: true }), true);
  assert.equal(hasMarketingPermission({ ...opts, pathname: "/", previewEnabled: true, consent: denied }), false);
  assert.equal(hasMarketingPermission({ ...opts, pathname: "/", previewEnabled: true, consent: null }), false);
  assert.equal(hasMarketingPermission({ ...opts, pathname: "/", previewEnabled: false }), false);
});

test("consent parsing, version and expiry", () => {
  assert.deepEqual(parseMarketingConsent(JSON.stringify(granted), now), granted);
  assert.equal(parseMarketingConsent(JSON.stringify({ ...granted, version: MARKETING_CONSENT_VERSION + 1 }), now), null);
  assert.equal(parseMarketingConsent(JSON.stringify(granted), now + MARKETING_CONSENT_MAX_AGE_MS), null);
  assert.equal(parseMarketingConsent("not json", now), null);
  assert.equal(parseMarketingConsent(null, now), null);
});

test("loader is preview-gated, consent-first and PageView-only", async () => {
  const controls = await readFile(new URL("../src/components/MarketingPrivacyControls.tsx", import.meta.url), "utf8");
  const layout = await readFile(new URL("../src/app/(site)/layout.tsx", import.meta.url), "utf8");
  assert.match(layout, /previewEnabled=\{process\.env\.VERCEL_ENV==="preview"\}/);
  assert.match(controls, /connect\.facebook\.net\/en_US\/fbevents\.js/);
  assert.match(controls, /"set", "autoConfig", false/);
  assert.match(controls, /"trackSingle", resolvedPixelId, "PageView"/);
  assert.doesNotMatch(controls, /"Purchase"|"Lead"|"ViewContent"/);
});
