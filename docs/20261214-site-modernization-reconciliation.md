# MJC Site Modernization Reconciliation

Version date: 2026-12-14  
Status: Proposed for owner review; isolated prototype only  
Owner and final human authority: Dr. Max Justice  
Baseline commit: `950b45a4428e595fb11a542722360ca6b17bc3a8`

## Current conflict

`AGENTS.md` and `content-governance.json` identified two dated source-of-truth documents as required. Both files were intentionally removed by prior commits and are absent at the baseline. The live Squarespace homepage also still uses runtime-governance and TrustMap-first language, while the repository's newer CyberShield governance uses AI Decision Assurance language.

The owner authorized an isolated review prototype using this replacement direction:

> Maximum Justice Cybersecurity helps organizations develop intelligence they can trust, make decisions they can defend, and achieve measurable business outcomes.

The prototype organizes the public experience around Intelligence, Assurance, and Leadership while preserving CyberShield as the current product and proof engine and preserving the primary `Challenge One AI Recommendation` conversion path.

## Proposed reconciliation

1. Treat the owner-authorized direction above as prototype authority for website content prepared after 2026-12-14.
2. Do not restore the removed 2026-06 source-of-truth documents merely because older governance references them.
3. Replace or update `content-governance.json` only after owner review of the prototype and final positioning.
4. Preserve CyberShield's AI Decision Assurance method, human-authority boundary, claims and evidence controls, and no-autonomous-approval language.
5. Account for Digital Brain, CORE, Trust Model, and TrustMap with explicit statuses instead of presenting all of them as current production offerings.
6. Mark CORE's public product detail as pending owner confirmation until supported architecture and commercial scope exist.
7. Mark Trust Model and TrustMap as preserved or future context rather than the primary conversion path.
8. Keep this branch and any preview non-production. No Squarespace edit, domain migration, DNS change, Google Workspace change, email change, or protected policy update is authorized by the prototype.

## Routes in scope

Primary redesigned route:

- `/`

Supporting discovery and metadata surfaces:

- `/capabilities.json`
- `/llms.txt`
- `/sitemap.xml`
- homepage canonical, Open Graph, Twitter, and JSON-LD metadata

Preserved and linked routes:

- `/brain-demo`
- `/ai-decision-assurance`
- `/assets/decision-assurance/ceo-10-questions.html`
- `/ai-security-ciso-profile`
- `/local-digital-brain`
- `/local-digital-brain-guide`
- `/msp`
- `/health-ready/`
- `/water-ready/`
- `/education/ai/trust/`
- `/education/ai/trust/strategy/`

## Feedback currency

- Original feedback date: not separately supplied.
- Receipt date: 2026-12-14.
- Page or build reviewed: homepage, attached capability surfaces, and legacy Squarespace discovery.
- Baseline commit: `950b45a4428e595fb11a542722360ca6b17bc3a8`.
- Current-state comparison: live Squarespace uses runtime-governance language; repository app uses CyberShield-first AI Decision Assurance language; owner directs a broader Intelligence / Assurance / Leadership prototype.
- Disposition: Accept the broader organizing model for the isolated prototype; constrain CyberShield to the current assurance conversion engine; defer all public release and protected-policy edits; request owner confirmation for CORE scope.

## Open owner decisions

- Whether the Intelligence / Assurance / Leadership positioning should replace protected governance records.
- What public facts, architecture, and commercial boundaries are approved for CORE.
- Which Trust Model and TrustMap capabilities, if any, are current rather than preserved or future.
- Whether the final Vercel surface should replace the Squarespace homepage after release review.
- Production-domain, DNS, Squarespace retirement, email, analytics receipt, and rollback approvals.

No public release is authorized by this document.
