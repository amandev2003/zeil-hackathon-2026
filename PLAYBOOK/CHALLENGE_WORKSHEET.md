# Challenge worksheet — complete at 10:00

**Live event update (9 October):** This is an open brief. Read [the organizer portal notes](LIVE_EVENT_PORTAL_NOTES.md) for the current judging rubric, checkpoints, and 14:48 freeze; older timings below are prep estimates.

Copy this file to `PLAYBOOK/CURRENT_CHALLENGE.md` when the challenge is released on **Friday 9 October 2026, 10:00 Auckland time**. Keep this blank template reusable. Do not fill in a product before reading the actual prompt.

## 1. Exact prompt and confirmed rules

**Prompt (verbatim or linked with source):**

> [Paste the actual challenge here.]

**Source / organizer / time checked:** ___

| Requirement to verify | Confirmed answer | Source / time | Open question |
|---|---|---|---|
| Eligibility, team size, internship requirements | | | |
| Prebuilt starter/components and coding-assistant rules | | | |
| Permitted APIs, datasets, network access, hosting | | | |
| Data/privacy and disclosure requirements | | | |
| Published judging criteria, if any | | | |
| Submission destination and deadline/timezone | | | |
| Repository access/visibility requirements | | | |
| Required video length/format or live presentation | | | |
| Deployed app required or optional | | | |

Unknown stays unknown. Last year's video + repository report is not a confirmed rule for 2026. If this starter is not allowed, set it aside and follow the organizer's instructions.

## 2. Read twice, then extract

- **USER:** ___
- **PROBLEM:** ___
- **CURRENT PAIN:** ___
- **DESIRED OUTCOME:** ___
- **CONSTRAINTS:** ___
- **SUCCESS LOOKS LIKE:** ___
- **Confirmed facts:** ___
- **Assumptions to validate:** ___
- **Questions for the tech team:** ___

## 3. Five directions

Write a one-sentence product and its visible user journey for each. Do not start implementation yet.

| Direction | Product / user outcome | Input → action → result | Main risk |
|---|---|---|---|
| A — obvious | | | |
| B — smarter | | | |
| C — unexpected | | | |
| D — commercial / ZEIL extension | | | |
| E — high demo impact | | | |

## 4. Score ideas out of 100

Give points directly within each maximum and total each row. This is **Aman's strategy tool, not an official judging rubric**. Reject below roughly 70 unless a documented constraint justifies it. Reject rule-breaking or unbuildable ideas regardless of score.

| Idea | User value /25 | ZEIL value /20 | Buildable ~5h /15 | Demo /15 | Originality /10 | Useful AI /10 | Credibility /5 | Total /100 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| A | | | | | | | | |
| B | | | | | | | | |
| C | | | | | | | | |
| D | | | | | | | | |
| E | | | | | | | | |

**Selected idea and why:** ___

**Best rejected alternative and why:** ___

**Aman's decision / time:** ___

## 5. Friday idea gate — complete before coding

- The user is: ___
- Their frustrating problem is: ___
- Our product solves it by: ___
- The AI uniquely helps by: ___
- The moment judges will remember is: ___

Business check:

- Could this logically create ZEIL value? How? ___
- Can a person understand the value within 30 seconds? Opening line: ___
- Why might a ZEIL employee say “we could actually use this”? ___
- Which claims are demonstrated, and which are hypotheses? ___

## 6. One workflow, one contract

**MVP promise:** Given ___, the user can ___ and sees ___ .

**Only core journey:** ___ → ___ → ___

**Done means:** ___

| Step | Owner | Input | Output / visible state | Complete? |
|---|---|---|---|---|
| Input and validation | | | | |
| Processing / AI | | | | |
| Result + evidence | | | | |
| Errors + retry | | | | |
| Persistence if essential | | | | |

Edit `shared/API_CONTRACT.md` before splitting implementation. Agree the one frontend base path, authoritative endpoint/function, request and response schema, record ID, errors, input limits, and persistence boundaries.

- **Authoritative endpoint/action:** ___
- **Record ID origin and propagation:** ___
- **State that must survive refresh/restart:** ___
- **Smallest storage solution, or why none is needed:** ___
- **Default Next.js backend / reason for Python fallback:** ___
- **Dependencies required and verified on Windows:** ___

## 7. Why this AI technique?

- Ambiguity or task AI improves: ___
- Non-AI alternative: ___
- Chosen technique: ___
- Lowest adequate complexity-ladder level: ___
- Model/provider and why chosen: ___
- Schema and validation: ___
- Deterministic rules/calculations: ___
- Evidence shown to the user: ___
- Uncertainty / missing information behavior: ___
- Timeout/error handling: ___
- Honest fallback and visible labeling: ___
- Responsible-AI or consequential-decision limits: ___

Do not add embeddings, RAG, a database, tool calling, or agents unless the chosen flow requires them. A score needs a defined scale; a percentage is not automatically a probability.

## 8. Scope and build sequence

**Must have to complete the journey:**

- [ ] ___
- [ ] ___
- [ ] ___

**Explicitly out of scope:** ___

**First working slice by lunch:** ___

**One optional magic feature:** ___

**May start only when:** core integrated, normal/failure behavior verified, enough time before freeze.

**Time box / stop condition / safe removal:** ___

Record other ideas in `PARKING_LOT.md`; they are not approved work.

## 9. Three acceptance cases

Use permitted or synthetic data. Store exact examples in the corresponding `examples/` folders.

| Case | Input / file | Expected visible behavior | Actual result | Checked by / time |
|---|---|---|---|---|
| Normal | | Real result, shared ID, useful evidence | | |
| Difficult / ambiguous / incomplete | | Honest uncertainty/partial result or validation | | |
| Failure / bad format / missing field / API down | | Bounded error, no fabricated success, retry possible | | |

- [ ] Loading always settles; controls recover.
- [ ] No blank screen, endless spinner, duplicate processing, or random result.
- [ ] Refresh/restart behavior matches documented persistence.
- [ ] Claims and evidence match real connected behavior.
- [ ] Tested on Aman's actual Windows laptop.

## 10. Demo story and backup

- 15-second problem/hook: ___
- 15-second solution insight: ___
- Main input → result example: ___
- Memorable moment, if implemented: ___
- Architecture in one sentence: ___
- Why this AI choice: ___
- Evidence of user value: ___
- Plausible ZEIL value: ___
- Honest limitation: ___
- Next step: ___

| Backup rung | Location / readiness | Last verified |
|---|---|---|
| A — deployed app, if allowed/available | | |
| B — localhost | | |
| C — visibly labeled preloaded/deterministic example | | |
| D — recorded walkthrough/screenshots | | |

## 11. Checkpoints

- [ ] 10:30 — idea selected by Aman.
- [ ] 10:45 — contract, MVP, and demo story agreed.
- [ ] 12:00 — happy path target checked; cuts made if behind.
- [ ] Lunch — feedback recorded with source and time, scope deliberately reconsidered.
- [ ] 14:00 — MVP complete or remaining work cut to core.
- [ ] 14:45 — optional extra stopped; three-case testing underway.
- [ ] **15:15 — freeze: no new features, dependencies, models, DB, architecture, or redesign.**
- [ ] 15:35 — README/repository ready.
- [ ] 15:50 — recording checked; submit with buffer.
- [ ] 16:00 — submission confirmed, subject to actual organizer deadline.

Use `DECISION_LOG.md` for tradeoffs and feedback. At freeze, switch to `SUBMISSION_CHECKLIST.md`.
