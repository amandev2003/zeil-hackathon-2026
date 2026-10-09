# Submission checklist

**Current-year update:** Read [LIVE_EVENT_PORTAL_NOTES.md](LIVE_EVENT_PORTAL_NOTES.md) first. The organizer portal specifies a **14:48** feature freeze, **three-minute video with face on camera**, **new private event repo shared with ZEIL**, and **16:00 hard deadline**. Earlier times below are superseded by the live portal.

Open at **14:48 Auckland time, Friday 9 October 2026**. The organizer's hard deadline is **16:00**; target a completed submission by **15:42**. Record the required video by about **15:16**.

## Rules and destination

- [ ] Confirm actual submission deadline/timezone and destination from the organizer.
- [ ] Confirm required deliverables: repository, video, deployment, form, presentation, and any declarations.
- [ ] Confirm video duration/format and repository visibility/access rules. Do not assume last year's format.
- [ ] Confirm use of this starter, coding assistants, APIs, data, and external assets is allowed; include required disclosures/credits.
- [ ] Confirm eligibility and team/member details are correct.

## Freeze — 14:48

- [ ] Stop features and move remaining ideas to `PARKING_LOT.md`.
- [ ] Add no new dependency, model, database, architecture, or redesign.
- [ ] Preserve a known working version before fixes.
- [ ] Limit work to blocking fixes, testing, clarity/polish, documentation, recording, and submission.
- [ ] Remove or clearly mark inaccessible/unimplemented controls; do not leave fake success paths.

## Product and reliability

- [ ] One complete input → processing → result flow works in the actual UI.
- [ ] One authoritative endpoint/function/schema is in use per action; no guessed routes or duplicate scoring.
- [ ] One record ID connects displayed results, backend work, and any persisted state.
- [ ] Normal case produces the expected real output.
- [ ] Difficult/incomplete/ambiguous case produces honest uncertainty or clear validation.
- [ ] Failure case produces an actionable error and recovers; no blank page, infinite spinner, or fabricated score.
- [ ] Loading disables duplicate submission appropriately and ends on success or failure.
- [ ] Refresh/restart behavior and persistence limits are understood and documented.
- [ ] Evidence excerpts are real and support displayed claims; warnings are visible.
- [ ] Score scale/meaning is defined; no unsupported probability, fairness, objectivity, or accuracy claims.
- [ ] Any magic feature is integrated and reliable, or cut from the demo.
- [ ] Important controls work by keyboard; labels, focus, contrast, and layout are usable.

## Setup, secrets, and repository — target done by 15:35

- [ ] README opens with the user's problem and useful outcome.
- [ ] README explains what works, actual AI approach, architecture, setup, limitations, and realistic roadmap.
- [ ] Startup steps match this repository and were checked on Aman's Windows laptop.
- [ ] Dependency lockfiles/tested versions are included; optional Python instructions match actual use.
- [ ] `.env.example` has names and placeholders only; real credentials remain local/ignored.
- [ ] Inspect staged/tracked files for keys, tokens, `.env` files, private inputs, logs, model assets, and build output.
- [ ] Browser-visible variables contain no server credentials.
- [ ] Screenshots/recordings contain no secrets or private personal data.
- [ ] Demo data is synthetic or otherwise permitted; source/asset credits are supplied where needed.
- [ ] Remove confusing abandoned core paths/notebooks from the final story, or clearly label nonessential experiments.
- [ ] Commit the final working state locally if using Git; record its identifier in submission notes.
- [ ] Check repository link and reviewer access using the expected access model.
- [ ] Claims about tests distinguish mocked/local checks from genuine live API or deployment checks.

## Demo and backup — target done by 15:16

- [ ] Check the confirmed format, then use `templates/DEMO_SCRIPT.md` as an adaptable guide.
- [ ] First 30 seconds identify the user, problem, solution, and value.
- [ ] Show the main workflow before discussing technology.
- [ ] Show only connected capabilities; distinguish live results, labeled samples/replays, and future work.
- [ ] Explain the actual AI technique and why it fits in plain language.
- [ ] Include plausible ZEIL/business relevance and one honest limitation.
- [ ] Aman can explain implementation, failure handling, and important tradeoffs without bluffing.
- [ ] Live/deployed app checked if available and allowed; no claim of deployment if untested.
- [ ] Localhost path checked; exact startup steps ready.
- [ ] Preloaded/deterministic sample visibly labeled and checked; never silently substitutes for failed inference.
- [ ] Recording/screenshots available independently of a live API.
- [ ] Watch the finished recording: readable text, audible narration, correct framing, no secret/private data, allowed duration.
- [ ] Open video/demo links and verify reviewer access; do not rely on upload completion alone.

## Submit — target 15:42, hard deadline 16:00

- [ ] Enter correct product/team/member details and all required links.
- [ ] Include required disclosures, credits, limitations, and access instructions.
- [ ] Double-check URLs point to the final version and have correct permissions.
- [ ] Submit through the confirmed organizer process before the deadline.
- [ ] Save confirmation, timestamp, and final submitted URLs in the fields below.
- [ ] Verify submission status; if something fails, follow the organizer's support process while there is time.

**Submitted at (Auckland):** ___

**Confirmation/reference:** ___

**Repository / revision:** ___

**Video:** ___

**App, if applicable:** ___

**Remaining disclosed limitations:** ___

## After submission

- [ ] Keep the submitted version stable unless organizers request changes.
- [ ] Network naturally, listen, share credit, and explain what was learned.
- [ ] Record follow-up ideas and feedback without promising unverified capabilities.
- [ ] Capture lessons for future work; celebrate completion without conflating a submission with selection.
