# Meta Pixel — Preview-only full implementation

Status: draft for owner approval. Do not merge or deploy to production without separate explicit approval.

## Gate
- Server layout passes `previewEnabled={process.env.VERCEL_ENV==="preview"}`.
- Production remains default-deny (`META_RUNTIME_REVIEW_APPROVED=false`, no approved paths), so merging this branch alone would not load the pixel in production.
- Sanity requesting tracking is not sufficient to enable production.

## Consent and events
- Visible Hebrew/English consent banner in Preview, with decline and privacy-preferences options.
- Before consent or after refusal: no Meta SDK script is created and no event is sent.
- After explicit consent only: load `connect.facebook.net/en_US/fbevents.js`, set `autoConfig=false`, init pixel `774455867193130`, send `PageView` only via `trackSingle`, with no custom parameters.
- Internal route changes after consent send one further `PageView` per pathname, also without custom parameters.
- No Purchase, Lead, ViewContent, medical information, form data, automatic advanced matching, custom audiences, CAPI, or campaign activation.
- Privacy preferences (footer link and privacy-policy section) can change or withdraw consent. Withdrawal stops further sends from this app and calls `fbq("consent", "revoke")` if the SDK already loaded; it cannot delete data already sent to Meta.

## Before production
Owner and legal approval of the privacy-policy draft, exact pages/routes, Meta data-source classification for the sensitive medical-rights context, retention, and a separate explicit production go-live decision are still required.
