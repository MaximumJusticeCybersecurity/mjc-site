# MJC Website Revamp: Approved Direction and Migration Readiness

- **Date:** 2026-12-15
- **Status:** Review preparation only; no public release, deployment, or DNS change is authorized
- **Owner and final authority:** Dr. Max Justice
- **Baseline commit:** `ed0d99605f55b371624a137c61affb1d73642ed9`

## Feedback currency and owner decisions

- Original feedback: 2026-12-14 website-revamp recommendation.
- Approval received: 2026-12-15.
- Reviewed surface: current MJC app homepage and supporting public routes.
- Disposition: accept the Sky-first guide and mission-led direction; use the approved portrait choice; prepare the voice audition and migration plan; keep the primary offer as **Challenge One AI Recommendation**; prepare, but do not perform, migration steps.
- User approval: “1. Approved. 2. Sky first with Challenge one AI recommendation. 3. your choice. 4. Approve. 5 Approve”
- This document supersedes the unresolved owner-decision list in `docs/20261214-site-modernization-reconciliation.md` for the decisions above. The removed June 2026 governance files remain intentionally absent.

## Repository baseline and affected routes

The task branch began from `ed0d99605f55b371624a137c61affb1d73642ed9`, the then-current head of PR #189.

Public routes changed or added by this implementation:

| Route | Effect |
|---|---|
| `/` | Revised first-person homepage and Sky mission prompt; primary conversion link retained. |
| `/capabilities` | New public status and capability page. |
| `/contact` | New contact destination with email and scope-conversation links; no form submission endpoint. |
| `/capabilities.json` | Updated machine-readable status, Sky guide, and engagement hierarchy. |
| `/llms.txt` | Updated agent-facing public positioning, status boundaries, and routes. |
| `/sitemap.xml` | Added the capabilities and contact routes. |

Linked routes such as `/brain-demo` and `/ai-decision-assurance` remain in place. The home-page portrait assets are local source assets and do not change domains.

## Approved public direction

- MJC remains the expert-led cybersecurity and AI governance firm.
- Sky is the first human-friendly guide to demonstrations, resources, and next steps; browser speech is an optional device voice, not a claim about a recorded or production voice.
- The primary customer action is **Challenge One AI Recommendation**.
- CyberShield remains the current AI Decision Assurance proof engine.
- MJC Brain remains a controlled public demonstration using fictional company data.
- CORE public details remain limited. Trust Model and TrustMap are preserved or future context, not a replacement conversion path.
- Advisory scope, pricing, and delivery timing are agreed in a scope review and confirmed in writing.
- Public content must not imply autonomous approval, production SaaS, certification, guaranteed outcomes, or unsupported credentials or customer proof.

## Migration snapshot (read-only, 2026-12-14)

The following observations were made during recommendation preparation. They are a point-in-time snapshot, not an instruction to change DNS:

- The apex and `www` domains resolve to Squarespace.
- `app` resolves to Vercel.
- Google Workspace MX records are present.
- `voice` did not resolve during the check.
- No SPF or DMARC TXT record was observed at the domain apex.
- DKIM was not confirmed. The check covered Google's default selector only; absence of that selector does not establish that no selector exists.

Recheck authoritative DNS, all relevant selectors, and every authorized sender immediately before any future email or domain change. Do not copy a guessed record value into production.

## Email-authentication candidates (not approved for publication)

1. **SPF:** inventory all authorized senders and their required includes first. Produce one merged SPF record only after the inventory is complete and the current TXT records are verified.
2. **DKIM:** obtain the domain, selector, and exact TXT value from Google Workspace Admin. Verify the selector against authoritative DNS before relying on it.
3. **DMARC:** choose a monitored report mailbox and verify SPF/DKIM alignment before considering a record. A monitoring-only policy such as `p=none` may be a staged candidate after owner review; do not publish without a functioning report destination and an approved rollout.
4. No SPF, DKIM, DMARC, MX, or other mail record has been changed by this work.

## Redirect and route map (candidate only)

| Existing entry | Candidate destination after separate approval |
|---|---|
| Squarespace homepage `/` | New MJC homepage `/` on the selected destination host |
| `/capabilities` | MJC `/capabilities` |
| `/contact` | MJC `/contact` |
| Existing Brain, assurance, profile, guide, and campaign routes | Preserve their current route or add a specifically reviewed redirect |

Before any migration, inventory the actual Squarespace URL set and map every material page. Do not apply a blanket redirect, retire Squarespace, change nameservers, or alter the apex/`www` records until the owner approves the exact route map and rollback.

## Contact and form handling

The new `/contact` page is deliberately not a replacement form service: it offers a direct email link and a Calendly scope-conversation link. It asks visitors not to send secrets or sensitive records. No form endpoint, email-delivery path, or lead-capture analytics has been added. Before retiring a current Squarespace form, verify its recipient, delivery, spam handling, privacy language, and any required analytics with the owner.

## Voice audition boundary

The existing Sky guide can preview installed browser speech voices on the visitor's device and labels them as device voices, not the recorded Sky voice. This supports an audition of locally available voices only. No voice provider, production API, recording, voice license, approved production voice, or DNS route for `voice` has been selected or configured. Any later recorded or generated voice requires explicit owner review of the sample, rights, disclosure, fallback, data handling, and cost before public use.

## Rollback and release gates

- Keep the current Squarespace homepage and DNS configuration unchanged until a separate, explicit owner approval.
- Treat the review branch and any preview as non-production; a preview login wall is an access limitation, not evidence that the site is ready to publish.
- For any future migration, retain the current Squarespace destination and a tested path back to it. Record the approved DNS values, TTLs, redirect map, form recipient, and rollback operator before change.
- A production release requires explicit review of desktop and mobile layouts, all links and clean routes, forms and email delivery, analytics, metadata, accessibility, public claims, and rollback. It also requires a separate owner release decision.
- This work performs no deployment, DNS, domain, email, Squarespace, or public-release change.
