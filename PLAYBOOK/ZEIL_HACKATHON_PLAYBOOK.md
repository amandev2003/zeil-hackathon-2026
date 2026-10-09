# ZEIL AI Hackathon 2026 — Aman's playbook

**Live event update (9 October):** The [organizer portal notes](LIVE_EVENT_PORTAL_NOTES.md) supersede this preparation plan where times, rules, model/key guidance, or submission requirements differ.

**Friday 9 October 2026 · Auckland · all times in this file are Auckland local time.**

**Mission:** earn a Top 5 place and a paid ZEIL summer internship by building one useful, understandable product and showing that Aman would be a good colleague. Treat the day as both a product-building audition and a team-fit interview.

This playbook preserves the research and strategy Aman supplied. It does **not** independently verify event rules, private conversations, historical judging criteria, or the historical demo environment. Reported insider advice is attributed below; conclusions drawn from it are explicitly strategy or inference. The challenge remains unknown. This starter prepares reusable infrastructure and decisions, not a challenge solution.

## 1. Event facts and rules to confirm

The supplied event information is: registration 9:00; welcome 9:30; meet the tech team 9:45; challenge release 10:00; lunch 12:00; afternoon build/test/refine; submission 16:00; networking afterward. The reported prize is paid summer internships for the Top 5, November 2026–February 2027.

Before relying on any assumption, confirm with the organizer's actual rules or briefing:

- Eligibility, team size, participation requirements, and internship conditions.
- Whether a generic prebuilt starter, reusable components, existing libraries, and coding assistants are permitted; any disclosure requirements. Keep preparation identifiable so it can be excluded if required.
- Permitted external APIs, credits, internet access, datasets, data handling, and hosting.
- The actual challenge constraints and published evaluation rubric, if provided.
- Exact submission destination, deadline/timezone, repository visibility/access, required deliverables, video length/format, and whether a deployed app or live presentation is required.

The supplied “short demo video + GitHub repo” format describes the previous winner's report, **not confirmed 2026 submission requirements**. Do not assume last year's process applies. Record confirmed rules and their source in `CURRENT_CHALLENGE.md` and the decision log.

## 2. What the supplied evidence says

### Reported conversations

**Nicholas Garcia-Scholtz, previous winner — as relayed by Aman:** prioritize the product and idea because ZEIL is interested in potential business ideas; get to know employees and show team fit; use coding assistants aggressively for a one-day proof of concept; use the tool you personally work fastest with. His current preference for Claude Code is a personal preference, not a requirement. He reported that last year's submission used a short demo video and GitHub repository, showing the product and explaining the technology.

**Marcus Chan, ZEIL AI — as relayed by Aman:** practice setting up LLM calls and understand different ways to use AI; bring enthusiasm.

**Jayme Francis Ramos, ZEIL full stack — as relayed by Aman:** avoid overengineering; deliver a functional idea; consider the end user from planning onward; postpone extended visual design until the core works; make a simple, broadly useful prototype with a plausible path to scale. “You are building a product in one day that actually makes sense, not a full startup SaaS.” Aman reports that Jayme checked anonymously with the team, who reacted positively to serious preparation. That is a positive signal, not a promise of selection.

### EasyHire product and demo — supplied observations

The winning post framed EasyHire as “the newest integration to ZEIL's end-to-end recruitment pipeline.” The visible journey was candidate CV/details submission followed by a recruiter dashboard with scores, summaries, and filters. An audio language test supplied a memorable extra. The approximately 3:14 demo moved through problem/product, main flow, extra feature, technical explanation, and roadmap/vision. Product value came before technology.

These observations do not establish how every displayed result was generated, nor what judges scored.

### EasyHire repository snapshot — supplied analysis, not independently reproduced here

Scope: all **98 tracked files**, commit **`d9b33bed7a1ffaa2875035e1f8857e62c7d5ea4f`**, dated **10 October 2025** in the supplied analysis. The snapshot does not prove precisely what ran during the historical demo.

| Area | Findings in the supplied analysis | Lesson for this workspace |
|---|---|---|
| Frontend | Next.js 15.5.4, React 19.1.0, Tailwind 4, shadcn/Radix, Framer Motion, SWR; candidate form, recruiter dashboard, and speech page exist | A familiar, visible workflow helps explain a product. These historical versions are not starter version recommendations. |
| CV extraction and matching | PyMuPDF extraction; keyword coverage; `BAAI/bge-m3` embedding similarity; `BAAI/bge-reranker-v2-m3` evidence relevance | Use AI techniques that actually address the task and can be explained accurately. |
| CV score | 50% keyword coverage + 30% shifted cosine similarity + 20% reranker; four default keywords each contribute 12.5 points; fixed Retail Salesperson job description | This is a heuristic score, not a calibrated probability. Do not reproduce an unexplained percentage. |
| CV limitations | No generative LLM evaluation, generated narrative summary, or returned evidence excerpts; Gemini appears only in a disconnected toy notebook | Claims about the implemented AI must match the connected execution path. Evidence should reach the UI. |
| Audio path | Browser MediaRecorder → FastAPI → FFmpeg → faster-whisper `small.en`, CPU `int8` | A useful extra still needs a complete, explainable integration. |
| Audio score | 40% WER agreement + 30% rate/pause heuristic + 30% MFCC/DTW acoustic similarity | This is not semantic speech reasoning or a validated general English assessment. |
| Audio persistence | Results not persisted or joined to applicant/CV records | Use one record ID across the main flow and any extra. |
| Routes and normalization | Main form probes guessed external CV routes instead of implemented Next `/api/upload`; CV FastAPI prototype refers to missing scorer/job paths; normalization ignores `final_score` and `meta.final_score` | Agree one endpoint and one response schema before parallel work. Never guess routes or silently drop the authoritative result. |
| Storage | Local PDF/NDJSON, browser localStorage, and process memory split state; no DB/auth; random-score `/upload` route shares the score log | Keep demo state coherent. Avoid duplicate scoring paths and fabricated success. Do not add auth or a complex DB without need. |
| Reproduced defects reported | Bare `cl` in form submission throws `ReferenceError` before the network call and leaves submitting true; tracked job-description filename has two trailing spaces, causing Windows checkout failure and potential literal-text fallback on POSIX when a path is missing | Test the real laptop and every visible submit path. Use portable filenames and intentional error states. |
| Setup/performance | Python dependencies, models, and FFmpeg not pinned/documented; CV models reload for each upload | Verify installation before the event; preload optional local assets and initialize heavy models once. |

**Likely winning strengths — inference, not judge records:** clear recruiter pain; one obvious input-to-result journey; familiar ZEIL context; a visible dashboard; genuine AI techniques that could be explained; one memorable recording feature; strong product framing and plausible ZEIL value.

**Do not copy:** fragmented routes, duplicate scoring, disconnected notebooks, fake/random success states, important state held only in a browser, or unsupported “objective,” “fair,” and “accurate” claims. Do not choose CV scoring merely because a previous winner did. Choose the product after reading the new challenge.

## 3. Product strategy and priority

**Build one useful product, not a miniature startup.**

Working formula:

> Real problem → ZEIL/business value → simple product concept → clear user workflow → meaningful AI → working core product → one memorable feature → clean usable UI → convincing ~3-minute demo → technical justification → future product vision.

### Aman's official working priority order (strategy, not published judging rubric)

1. Clear problem.
2. Strong product idea / ZEIL value.
3. One complete end-to-end flow.
4. Reliable integration.
5. Useful AI.
6. Evidence / explainability.
7. Good UX.
8. One memorable extra.
9. Visual polish.
10. Stretch features.

Keep user-friendly flow in the plan from the start. Spend visual-design time after the core journey works. Favor a proof of concept that makes sense over production engineering without a demonstrable benefit.

### Hard no list

- Auth unless the challenge requires it.
- A complex database prematurely; microservices; multi-agent novelty.
- Fine-tuning unless required; model downloads during the final demo.
- Unnecessary landing pages; hour-long CSS sessions.
- Rebuilding an API that already solves the required need.
- Hidden duplicate logic, guessed endpoints, notebook-only core logic.
- Random fallback scoring or fabricated successful results.
- Features after freeze; sacrificing a working demo for architectural purity.

## 4. The 10:00 challenge protocol

Copy `CHALLENGE_WORKSHEET.md` to `CURRENT_CHALLENGE.md` at challenge release. Read the prompt twice and extract **user, problem, current pain, desired outcome, constraints, and what success looks like**. Paste the actual challenge and rule sources. Separate confirmed facts from assumptions.

Generate five distinct directions before committing:

| Direction | Prompt |
|---|---|
| A — obvious | What directly solves the stated problem? |
| B — smarter | Which better insight removes unnecessary work? |
| C — unexpected | What useful angle would others overlook? |
| D — commercial / ZEIL extension | Where could this strengthen a real ZEIL workflow? |
| E — high demo impact | Which useful outcome can be made immediately visible? |

Score each with points up to the stated maximum, then add them. This **internal selection tool is not a ZEIL judging rubric**.

| Criterion | Maximum |
|---|---:|
| User value | 25 |
| ZEIL/business relevance | 20 |
| Buildability in roughly five hours | 15 |
| Demo impact | 15 |
| Originality | 10 |
| Meaningful AI | 10 |
| Technical credibility | 5 |
| **Total** | **100** |

Usually reject ideas below about 70 unless challenge constraints justify the tradeoff. A high score cannot override a rule violation or an unbuildable critical dependency.

Before coding, Aman must complete and choose:

- The user is: ___
- Their frustrating problem is: ___
- Our product solves it by: ___
- The AI uniquely helps by: ___
- The moment judges will remember is: ___

**Business test:** Could this logically create ZEIL value? Is the value understandable in 30 seconds? Could a ZEIL employee reasonably say “we could actually use this”? State how it saves time, removes friction, improves information, or helps a decision. Treat untested numbers as hypotheses.

**Why-AI test:** Identify the exact ambiguity or information-processing step AI improves. Describe the non-AI alternative and why the chosen technique helps. If the task is exact calculation or a fixed rule, write normal code.

## 5. AI selection without unnecessary complexity

| Need | Smallest useful starting technique |
|---|---|
| Interpretation, explanation, generation | One LLM call |
| Reliable extraction into JSON | Structured output with schema validation |
| Semantic matching | Embeddings with explicit deterministic comparison |
| Refine relevance among candidates/documents | Reranker after retrieval |
| Answer from supplied documents | Retrieval-augmented generation, with evidence |
| Choose and execute dynamic actions | Tool calling, only when action selection is genuinely needed |
| Exact calculation, filtering, eligibility | Normal deterministic code |
| Predict from tabular data | Traditional ML, if data and validation justify it |
| Images, audio, video | Multimodal only when it improves the workflow |

Complexity ladder: **single LLM call → structured output → LLM + deterministic logic → embeddings/retrieval → RAG → tool calling → agentic workflow → multi-agent**. Start as low as possible and move up only to solve an observed requirement. The hard-no rule still applies to multi-agent novelty.

Preferred hybrid:

```text
Input
  → deterministic preprocessing
  → AI interpretation/reasoning
  → structured JSON
  → deterministic validation/scoring
  → result UI with evidence and warnings
```

Prepare OpenAI as a default option, not a product requirement. Useful applications include extraction, reasoning, contextual classification, explanations, tool selection, and multimodal interpretation. Do not ask an LLM to perform exact math, enforce hard eligibility, filter on fixed values, or replace a simple ranking formula.

For matching/ranking, embeddings plus deterministic rules may be stronger than pure LLM scoring. Do not add a vector database simply to use embeddings. Start with small in-memory or file-backed data only where that serves the challenge and demo; document persistence limits.

RAG is justified when answers require external/document evidence and the relevant content must be selected. Do not call a single prompt with pasted text an elaborate knowledge system. Prefer an explicit sequence of known steps to an agent when the path is predictable. Tool calling must have bounded actions and validated inputs; no open-ended autonomy for appearance's sake.

Structured output improves shape, not factual truth. Validate JSON, required fields, limits, and evidence separately. Handle refusal, truncation, timeout, unavailable configuration, and schema errors as intentional failures.

## 6. Architecture and integration contract

Default to Next.js + TypeScript + Tailwind with Next.js route handlers for simple cases. Use the optional FastAPI skeleton only when Python/ML offers a concrete advantage. Keep dependencies minimal and replaceable. A second runtime creates setup and integration work; make that tradeoff explicitly.

Before parallel implementation, edit `shared/API_CONTRACT.md` to agree:

- One frontend API base path.
- One authoritative endpoint per action and one response schema.
- One authoritative scoring/reasoning function.
- One record ID carried through frontend, backend, and any persistence.
- Input constraints, success fields, evidence/warnings, and error codes/statuses.
- What state must survive a refresh/restart and the smallest sufficient storage choice.
- What the UI does while loading, on empty/partial output, and on every failure.

Do not let the browser probe possible URLs. Do not create multiple “temporary” implementations of the same action. If Python is adopted, the browser should keep the agreed frontend API path; document which server owns the logic and how it is reached. Avoid silent response normalization that discards the authoritative score or ID.

No secrets in browser code, `NEXT_PUBLIC_*` values, source files, screenshots, recordings, or the repository. Keep real credentials in ignored local environment files. Use example values in `.env.example`. Log error codes and IDs rather than private documents or credentials.

Initialize heavy local models once. Pre-cache assets before the event if permitted and actually needed. Do not download models during the demo. Verify paths and dependencies on Aman's Windows laptop; avoid trailing spaces, reserved filenames, and POSIX-only assumptions.

## 7. Build order, MVP, and coding-agent discipline

1. Decide user, problem, core outcome, and demo story with Aman.
2. Define the smallest complete flow and write the API contract.
3. Connect one real happy path from input through processing to a visible result.
4. Make loading, validation, failure, retry, and empty states intentional.
5. Add evidence and warnings; make critical demo state coherent.
6. Run normal, difficult, and failure cases end to end.
7. Add one memorable extra only if the core remains reliable and there is time.
8. Improve clarity and visual hierarchy; record and submit.

The MVP is one demonstrable journey, not a checklist of independent screens. Define a completion test in the worksheet: “Given ___, the user can ___ and sees ___, including evidence/error handling.” Cut anything unnecessary to that test and the agreed demo.

**Aman owns product decisions. The agent implements. Aman tests and understands. The agent fixes and polishes.** Avoid handing the unknown challenge directly to an agent and accepting whatever it builds. Generate and critique directions first, then choose.

Use this operating prompt:

> We are building a one-day ZEIL AI Hackathon proof of concept. Product value over engineering complexity. One complete workflow before extras. Keep dependencies minimal. Do not add auth unless required. Do not redesign architecture without explaining why. Prioritize demo reliability. Do not build Parking Lot items. Do not add features outside the agreed MVP. Use the shared API contract and record ID. Never fabricate success. Explain changes so Aman can explain the system.

Work in small reviewable slices. Ask the agent to explain the changed execution path and error behavior. Run the flow after each integration. Do not accept code Aman cannot explain. Use whichever assistant/editor Aman knows best; a previous winner's tool preference does not override his own speed and comfort.

## 8. Explainability, UX, and responsible AI

For a score, ranking, recommendation, or classification, make the basis visible when possible:

```text
Result: [meaningful label or score with defined scale]
Why?
✓ [criterion supported by input]
✓ Evidence: “[actual excerpt]”
⚠ Missing or uncertain: [specific limitation]
```

The supplied “87%” example is a layout idea, not a calibrated confidence statement. Do not use a percentage unless its interpretation and calculation are clear. Quote evidence from the real input/source; do not fabricate it. Separate inferred conclusions from source facts. For consequential decisions, position the tool as decision support unless automated final decisions have actually been validated and are appropriate.

Do not claim fairness, objectivity, accuracy, general language proficiency, or validated business impact without supporting evaluation. Use synthetic or appropriately permitted demo data. Collect only what the flow needs. Explain model uncertainty and material limitations in the UI/demo/README where relevant.

UX checklist: one obvious next action; readable labels; clear required fields; disabled duplicate submission; visible progress; understandable validation; no blank screen/infinite spinner; actionable error/retry; result and evidence close together; keyboard-usable controls; readable contrast; useful small-screen layout. Visual polish supports these basics after the flow works.

## 9. The magic feature and stretch gate

Add **one** extra only after the main flow is complete, integrated, tested, and reliable. It should deepen the same workflow or be safely demonstrable. Reuse the contract, record ID, and architecture. An unrelated second prototype is not a magic moment.

Before starting, write its user benefit, demo moment, estimated time, failure behavior, and removal plan. If it threatens the core, move it to `PARKING_LOT.md`. Do not implement Parking Lot items without Aman's explicit selection and a revised scope. After freeze, all new features stay parked.

## 10. Day-of timetable

| Auckland time | Work | Exit condition |
|---|---|---|
| 09:00–10:00 | Register, welcome, meet/network with team; no coding | Rules captured, useful questions asked, ready for prompt |
| 10:00–10:30 | Read challenge, generate five directions, score and choose | Aman approves one idea and a clear user outcome |
| 10:30–10:45 | Architecture, API contract, MVP and demo story | One contract and executable slice plan |
| 10:45–12:00 | Build the happy path | Working core by lunch is the target |
| 12:00–12:30 | Lunch/network and lightweight feedback | Record feedback without automatic scope expansion |
| 12:30–14:00 | Complete MVP | Main flow integrated and usable |
| 14:00–14:45 | Evidence, UX, and one magic feature if safe | Coherent demo with honest outputs |
| 14:45–15:15 | Normal, difficult, and failure testing | Intentional UI states; high-risk defects fixed |
| **15:15** | **Feature freeze** | No new scope or infrastructure |
| 15:15–15:35 | README and repository cleanup | Setup and limitations match reality |
| 15:35–15:50 | Record demo and verify playback | Usable video/backup assets |
| 15:50–16:00 | Submission buffer | Submitted through the confirmed process |
| After 16:00 | Networking | Reflect, thank people naturally, discuss learning |

After approximately **15:15**, add no dependencies, models, database, architecture changes, or redesign. Only fix, test, polish, record, document, and submit. A late idea belongs in the roadmap.

## 11. Testing and API failure plan

Always prepare three cases in `examples/` and run them through the actual UI:

1. **Normal:** representative valid input reaches a real result with consistent ID and evidence where applicable.
2. **Difficult:** ambiguous, incomplete, unusually long, or conflicting input gets an honest partial/uncertain result or clear validation.
3. **Failure:** malformed input, missing required fields, failed/unconfigured model/API, or upload rejection gets a bounded, actionable error.

Check that loading always finishes, controls recover, retry is safe, and errors never masquerade as successful scores. Check refresh/navigation behavior for important demo state. Avoid claiming a mocked test proves a live service call; label what was actually exercised.

For API trouble: show a clear error; respect timeouts; offer a retry; use a small number of bounded retries only where safe. If using a preloaded sample, visibly label it as a sample/replay, give its source, and preserve the real failure state. Never silently replace a failed inference with random or invented success. Keep a known input ready; this does not mean a fake model output is acceptable.

## 12. Demo, backups, and final hour

Use `templates/DEMO_SCRIPT.md` and the confirmed current-year requirements. The approximately three-minute structure is based on supplied winner observations, not a mandatory event format:

- 0:00–0:15 — hook and specific problem.
- 0:15–0:30 — solution insight.
- 0:30–1:30 — input → AI step → useful result → magic moment, if implemented.
- 1:30–2:15 — architecture, actual AI technique, and why it was chosen.
- 2:15–2:40 — user value and plausible ZEIL/business value.
- 2:40–2:55 — realistic next steps.
- 2:55–3:05 — vision and memorable closing.

Product first, technology second. Show the real connected behavior. Do not spend recording time on setup commands unless required. State where outputs are heuristic, inferred, mocked, or limited. Do not claim an unbuilt roadmap feature exists.

Backup ladder:

**A. Deployed live app → B. localhost → C. clearly labeled deterministic/preloaded demo example → D. recorded walkthrough/screenshots.**

Test each available rung before relying on it. Deployment is optional until rules and account access are confirmed. A preloaded example must be distinguishable from a fresh live result. Keep the main recording playable without a live API.

At freeze, execute `SUBMISSION_CHECKLIST.md`. Preserve the working version, fix blocking defects, document setup and limitations, verify no credentials/private data, record, watch the video, check repository access, and submit with the full ten-minute buffer. Do not let cleanup consume the recording window.

## 13. GitHub, README, and hygiene

Make the README's first paragraph sell the user outcome, not the stack. Include problem, solution, demo, key features, architecture, AI approach, stack, setup, limitations, responsible-AI note when relevant, and a realistic roadmap. Use `templates/README_TEMPLATE.md` after the idea is chosen.

Keep lockfiles and tested versions, one set of startup steps, `.env.example`, and clear optional-backend instructions. Commit small coherent milestones locally where Git is in use. Before publishing, inspect tracked files for secrets, private inputs, build output, logs, recordings with credentials, and machine-specific paths. Do not claim setup is verified on a fresh machine unless tested. Keep evidence of actual verification and material limitations.

## 14. Networking and team fit

Use existing relationships; do not mass-message additional staff now. During the event ask about real problems and how prototypes become features:

- “What kinds of AI problems have been most interesting at ZEIL recently?”
- “What part of building AI products has been surprisingly difficult?”
- “What kinds of prototypes usually become real features?”
- “If you could fix one frustrating part of the ZEIL experience with AI today, what would it be?”

Lunch feedback: “We're experimenting with X because we noticed Y. Does that problem resonate with what you've seen?” Listen and log the answer. Treat feedback as evidence to assess, not a command to add features. Check whether any employee conversation can be publicly quoted before using names or quotes in the submission.

Be someone the team would want beside its engineers for three months: curious, clear, calm, enthusiastic, receptive to feedback, and able to explain your own system. Share credit. Explain tradeoffs without bluffing.

## 15. Decision log, parking lot, and internal readiness review

Use `DECISION_LOG.md` for timestamped choices, alternatives, tradeoffs, employee feedback, rule confirmations, and cuts. Use `PARKING_LOT.md` for appealing extras that do not belong in the current MVP. Write down uncertainty instead of letting it silently become fact.

Internal product/hiring readiness check — **not a published judging score**. Rate each 0 (missing), 1 (partial), or 2 (convincing):

| Check | Score /2 |
|---|---:|
| Problem and intended user are specific | |
| Product value is understandable within 30 seconds | |
| ZEIL relevance is plausible and explained | |
| One end-to-end flow works reliably | |
| AI choice is useful and honestly described | |
| Outputs show evidence/limitations where needed | |
| UX handles normal and failure states | |
| Demo is clear and has a working backup | |
| Aman can explain the implementation and tradeoffs | |
| Collaboration shows curiosity, calm, and responsiveness | |
| **Total /20 — internal reflection only** | |

Use low scores to fix the core or simplify the story, not to invent extra features.

## 16. Emergency one-page strategy

If time is running out:

1. Read the actual challenge and obey confirmed rules.
2. Name one user, one painful task, and one useful outcome.
3. Choose the smallest credible AI technique; keep exact logic deterministic.
4. Keep one input → processing → result journey, one API contract, and one record ID.
5. Make the real flow work; show evidence and honest errors.
6. Cut extras. Park architecture work. Freeze at 15:15.
7. Test normal, difficult, and failure input on the actual laptop.
8. Prepare localhost, a labeled sample, and a recording as applicable.
9. Show the product first; explain only technology actually connected to it.
10. Submit by the confirmed deadline, then be a thoughtful prospective teammate.

**A clear, reliable, useful proof of concept that Aman understands is the target.**
