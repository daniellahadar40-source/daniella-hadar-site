# Meta Pixel – supervised preview only

This draft intentionally does **not** load Meta scripts on the existing public website, medical-rights content, course pages, contact forms, Sanity Studio or production. The separate root layout has no links to these pages. Production is blocked even if the environment variables are set.

## Review and test

1. Review Meta's data-source category and restrictions for this business, the pixel's existing sources, and the current business tools terms. Do not work around restrictions. Disable automatic events and automatic advanced matching in Events Manager before testing. Do not use an event setup tool or CAPI to bypass these safeguards.
2. Review the Vercel preview deployment; keep it restricted to authorized reviewers. In **Preview only** set `META_PIXEL_PREVIEW_ENABLED=true` and `META_PIXEL_ID` to the verified existing pixel ID provided separately by the owner. Redeploy the preview. For local development these same variables can be set in an ignored local environment file.
3. Open `/pixel-preview` directly in a new tab (no query, fragment, or referrer). Before clicking consent, check DevTools Network: no calls to Meta. The reviewer can either leave the page or explicitly click the test button. Verify exactly one PageView from the neutral preview URL in the correct Events Manager; inspect request data. No purchases or leads, no personal identifiers in event parameters and no health-related information should be transmitted.
4. Inspect console errors and run `npm run lint` and `npm run build`. Check the existing public pages, Studio and checkout links remain unchanged. Confirm the test route returns 404 in a production build and when the preview flag or valid pixel ID is absent.
5. After testing, remove the preview environment variables or leave the flag false. No production tracking is authorized by this PR.

## Before a separate production rollout

Review whether any real page and its URL/referrer are eligible for tracking given the medical-rights subject matter and Meta's restrictions. Do not deploy a global pixel on the public layout. No health-related page visits, medical details, form fields, navigation assistant text or purchase/lead signals revealing health information may be shared. Consent does not override Meta's prohibited-data rules. If no safe page exists, use privacy-preserving aggregate measurement instead. Update the public privacy policy and implement appropriate consent and withdrawal and review the actual network payloads before enabling any permitted production events. Schooler/Cardcom integrations require separate review.

Reference: https://business.facebook.com/business/data-privacy/compliance
