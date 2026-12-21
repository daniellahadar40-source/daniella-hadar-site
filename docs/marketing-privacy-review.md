# Meta Pixel - privacy-first rollout
Date: 2026-12-21

## Scope and status

Existing Pixel ID: 774455867193130. Do not create another data source.
This branch prepares configuration and consent controls; no Meta SDK, pixel image, CAPI call, PageView, automatic event or advanced matching is installed. No page is approved to send data.

In Studio: הגדרות אתר > חיבורים ומערכות שיווק. The existing ID is the code fallback and is shown in the field description; if desired, save it in the CMS field. The activation-request switch records a future request only and cannot turn on tracking. The approved-route gate in code is empty and disabled; a CMS edit does not override it.

The visitor's privacy choice is stored locally only, versioned and expires after 180 days. The banner is intentionally absent while no page qualifies; no consent is assumed. In the privacy policy, a visitor can record refusal, withdraw or reset a choice. A future change must increment the consent version when the purpose or provider changes.

## Route audit (default deny)

| Route | Decision | Reason |
| --- | --- | --- |
| / | Blocked | Medical-rights services, questions and product content appear on the landing page. |
| /about | Blocked | Medical-rights professional context. |
| /knowledge and /knowledge/[slug] | Blocked | Health/disability topics and article URLs. |
| /courses and /courses/[slug] | Blocked | Disability-related purchases and course URLs may imply sensitive information. |
| /contact | Blocked | Tally form, contact and possible sensitive submissions. |
| /testimonials | Blocked | Potential health-related user experiences. |
| /privacy-policy and /accessibility-statement | Blocked | Not marketing measurement destinations. |
| /studio, /api/*, error/unknown routes, new routes | Blocked | Administration, backend or unreviewed context. |

Not all personal information is medically sensitive, but the site's subject and links may reveal sensitive interests. A consent checkbox alone does not make such data acceptable under Meta terms.

Meta policy reference: https://business.facebook.com/business/data-privacy/compliance
Before activating anything: review the exact data-source classification and event restrictions in Meta Events Manager; verify the existing Pixel owner and permissions; record an approved purpose and exact neutral landing page; confirm URL, query, referrer, host, title, product, context and event payload are not sensitive. Do not use vague/custom event names to circumvent a platform restriction. Disable automatic events and automatic advanced matching; do not send user/contact fields or health information. Do not collect or transmit forms, assistant input, user identities, purchase content or sensitive page views. Do not use CAPI as an alternative to a prohibited browser event.

A future eligible page needs an isolated document/route architecture so a loaded third-party script cannot survive client-side navigation to sensitive pages. Do not mount Meta's script in the shared site layout. Recheck consent before each eligible dispatch; ensure rejection, withdrawal, storage failure, unapproved routes, preview environments, missing/invalid config and network errors fail closed. A draft or approval request is not a grant to collect data. Run network tests (including navigation to all blocked routes) and verify that no Meta request happens without permission. Audit the live Meta data-source restrictions with the account owner before release.

## Schooler and Cardcom

No Purchase event is implemented. Check whether each provider supports consent-aware, policy-compliant events, what data is transmitted, and whether a purchase can itself imply a health/disability condition. Do not attach this Pixel to every payment, order-confirmation or learning page by default. If Meta restrictions disallow the event or the product is sensitive, use internal aggregate reporting (not Meta conversion tracking) instead. Any future integration needs separate review and testing.

## Privacy policy and existing data handling

The previous site policy said the contact form and purchase links did not exist. The proposed replacement describes Tally, possible Rav-Messer contact-detail transfer, external course checkout, local settings, the navigation assistant and inactive Meta tracking. Contact-page guidance discourages personal medical information. The webhook no longer logs contact details, message content or submission identifiers, and avoids logging raw third-party error responses. Its notification behavior and list connection are unchanged.

Before publishing the policy, the owner must verify current Tally fields and retention, Vercel and Sanity service terms/settings, the actual Rav-Messer recipient list and consent flow (separate marketing opt-in if needed), actual Schooler/Cardcom purchase providers and data handling, applicable privacy requirements, and the correct privacy contact. Confirm the Tally webhook secret is configured in production. Do not represent this technical mitigation as legal compliance.

## Verification before production

- Run `npm run test:privacy` (Node 22.18+ or Node 24) for the standalone policy/consent tests and `npm run lint` / `npm run build` in the full project.
- On a preview, verify Studio fields, footer link/anchor, privacy page in Hebrew and English, keyboard access, storage behavior, contact form display and existing purchase links. Do not submit a real person's information during tests.
- Inspect browser network on each public route and after navigation. No Meta collection request or SDK must appear, regardless of the CMS switch or choice. No marketing opt-in banner should appear yet.
- Review owner-confirmed privacy practices and Meta data-source category. Obtain explicit approval before any production merge or deployment. No real tracking or events can be tested in this branch because they are intentionally not activated.
