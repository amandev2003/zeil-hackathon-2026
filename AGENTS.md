# ZEIL one-day prototype operating rules

This repository began as Aman's preparation workspace. On 9 October 2026, the organizer issued an open brief and Aman chose to keep CV onboarding and candidate-facing **Why this job?** while enhancing work evidence as the main event workflow. After Aidan's feedback, Aman chose a field-neutral **Showcase your work** feature: candidate-written examples and optional public GitHub import feed one Gemini-written, evidence-checked recruiter brief in `frontend/`. The product also has a Gemini-rated comparison with two fictional candidate profiles and a local candidate-facing job evidence score. Candidate scores count evidenced listed requirements; they are not hiring scores. Sample listings and fixture CVs are fictional; this is not connected to ZEIL. Do not add further features without Aman's product choice. Read `START_HERE.md` and `PLAYBOOK/LIVE_EVENT_PORTAL_NOTES.md`; current organizer rules supersede older preparation estimates.

## Product ownership and scope

- Aman owns product decisions and explicitly starts implementation; the agent implements; Aman tests and understands; the agent fixes/polishes.
- Build one useful product, not a miniature startup. Product value over engineering complexity.
- Complete one integrated workflow before extras. Do not add features outside the agreed MVP.
- `PLAYBOOK/PARKING_LOT.md` is not approved scope. Build an item only after Aman explicitly selects it and the agreed scope is updated.
- Explain a proposed architectural change and its product/reliability benefit before proceeding; reuse existing simple paths when possible.
- Use the tool Aman is fastest with. Do not require a different coding assistant because of reported winner preferences.
- Confirm organizer rules for prebuilt assets, eligibility, APIs, data, AI assistance, deployment, and submission. Do not assert that this starter or last year's format is automatically permitted.

## Implementation guardrails

- Prefer Next.js route handlers for simple cases; adopt the optional Python backend only for a concrete need.
- Keep dependencies minimal. Do not add auth unless required, premature complex databases, microservices, fine-tuning, multi-agent novelty, unnecessary landing pages, or unneeded RAG/vector infrastructure.
- When Aman chooses to begin implementation, agree a shared API contract before parallel implementation: one frontend API base path, one authoritative endpoint per action, one response schema, one scoring/reasoning function, and one record ID across the flow.
- Never guess endpoints, hide duplicate logic, or put core behavior only in a notebook.
- Use AI for semantic ambiguity and normal code for exact calculations, filtering, fixed eligibility, and simple formulas.
- Validate structured outputs. Handle timeout, invalid input/output, refusal, unavailable configuration, and provider errors intentionally.
- Never fabricate a successful result, random score, evidence excerpt, or test/deployment claim. Label samples, mocks, and replays clearly; do not silently use them when a real request fails.
- Show evidence, missing information, and warnings where relevant. Define score meaning. Avoid unsupported “fair,” “objective,” “accurate,” or calibrated-probability claims.
- Keep important demo state coherent; document persistence limits. Reuse the same record ID for an extra feature.
- Keep credentials server-side and in ignored local environment files; commit only example values. Do not log keys or private inputs.
- Use portable filenames and paths. Verify dependencies and the real flow on Aman's Windows laptop. Initialize heavy models once and pre-cache permitted assets before the event if needed.

## Verification and delivery

- After integrating a meaningful slice, check the actual input → processing → result flow.
- Cover normal, difficult/ambiguous/incomplete, and failure cases with intentional UI states.
- Loading must settle; retries must be understandable; no endless spinners or blank screens.
- Distinguish mocked/local tests from actual live API and deployed checks in reports.
- Keep Aman able to explain the changed code, AI choice, errors, limitations, and tradeoffs.
- Keep a tested demo backup ladder: deployed app if available, localhost, visibly labeled preloaded/deterministic example, recording/screenshots.
- At **14:48 Auckland time on 9 October 2026**, freeze features per the live organizer portal. Add no dependencies, models, database, architecture, or redesign. Only fix, test, polish, record, document, and submit.
- Use the confirmed current-year submission requirements; the strategy documents are not an official judging rubric.
- Record important decisions/feedback in `PLAYBOOK/DECISION_LOG.md` and unapproved extras in the Parking Lot.

## Preparation boundary

Before the challenge, permitted work in this workspace is generic setup, the existing candidate-home UI scaffold, the explicitly requested candidate-evidence prototype described above, reusable UI/error patterns, adaptable contracts, documentation, and verification. Do not add challenge-specific database schemas, ranking models, recommendation logic, RAG pipelines, agents, or an assumed event submission product.
