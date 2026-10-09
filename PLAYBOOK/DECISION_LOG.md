# Decision log

Use **Auckland local time**. Keep entries short and timestamped. Distinguish an organizer rule, employee feedback, measured result, and your inference. A conversation can inform the product without becoming an official judging criterion.

## Entries

| Date / time | Type | Decision, rule, observation, or feedback | Source / evidence | Alternatives and tradeoff | Owner / follow-up |
|---|---|---|---|---|---|
| 2026-10-07 | Preparation scope | Prepare a generic starter and strategy; leave the product undecided until challenge release | Aman's consolidated brief | Enables setup practice without pre-solving the unknown challenge; actual prebuilt-code permission still needs organizer confirmation | Aman: confirm rules |
| 2026-10-08 | Exploratory prototype | Aman selected a candidate-facing “Why this job?” prototype to explore evidence gaps and next steps before challenge release | Aman's direct request | Keep it separate from the unknown challenge; sample content must be labeled and live AI is optional | Aman: review prototype and confirm organizer rules before event use |
| 2026-10-08 | Exploratory prototype extension | Aman asked to build CV-to-profile import, optional public GitHub evidence, candidate job explanation, and a recruiter preview now to save Friday time | Aman's direct request | Keep a single Next.js prototype with editable/confirmed fields, no account or database, and no assumption that the unknown challenge uses it | Aman: review the flow and confirm whether prepared code is allowed |
| 2026-10-08 | Exploratory project shortlist | Aman asked for three or four job-specific GitHub project recommendations before choosing an OpenAI model | Aman's direct request | Rank transparent public repository terms locally; include older repos through basic metadata, label limited coverage and unconfirmed projects; defer model selection | Aman: review recommendations against real examples |
| 2026-10-09 10:29 | Product choice | Aman chose to keep CV onboarding and Why this job, while enhancing the GitHub feature as the main hackathon workflow | Aman's direct request and current-year open brief | Add a recruiter role-specific top-four project brief using supplied Gemini key; keep existing flows, avoid a separate ranking score, and disclose prepared code | Aman: review live demo and ensure new private event repo/README submission rules |
| 2026-10-09 10:45 | Employee feedback | Team conversation raised LLM score variability/fairness, public-versus-private GitHub limits, and separate TalentSeeker gaps in candidate freshness and engagement tracking | Aman's supplied transcript; see `TEAM_CONVERSATION_NOTES.md` (speaker attribution/transcription uncertain) | Keep evidence-linked GitHub brief and avoid numeric hiring scores; record engagement tracking as a separate opportunity, not today's MVP | Aman: verify any public attribution against recording; keep agreed scope |
| 2026-10-09 12:14 | Employee feedback and product choice | Aman supplied a conversation with Marcus and requested closer ZEIL styling plus a candidate-side score for each job | Aman's transcript and direct request; public ZEIL site inspected on 9 October | Use the site's observed violet, lavender, and Basel Grotesk styling; calculate a local 0–10 fraction of listed requirements evidenced by confirmed profile text; keep explanation and unknowns visible. This is not an LLM suitability or hiring score. | Aman: review score wording and live visual fit |
| 2026-10-09 12:55 | Employee feedback and product choice | Aidan Gleeson observed that GitHub-only evidence excludes many ZEIL candidates. Aman chose to start a broader "Showcase your work" feature. | Aman's report of Aidan's feedback and direct instruction to build | Add candidate-controlled work examples from any field, keep public GitHub as an optional importer, and use one Gemini recruiter brief for both source types. Manual descriptions are self-reported, and neither link nor GitHub metadata verifies authorship. | Aman: review the new candidate and recruiter flow |
| 2026-10-09 14:05 | Employee feedback and product choice | Aman relayed Emil's suggestions: give recruiters a home page with Projects, then let them open a shortlisted candidate and prepare a personalized reply. | Aman's direct request, paraphrasing Emil | Reuse the candidate-home layout for `/recruiter`, retain the existing review at `/recruiter/project`, and add an editable Gemini draft with an explicitly labeled basic template backup. Copy is manual; no email is sent. Aidan's further changes are deferred as Aman requested. | Aman: review wording and visual fit |
| 2026-10-09 14:58 | Employee feedback and product choice | Aman relayed Aidan's suggestion to place GitHub inside the field-neutral Showcase your work section. | Aman's direct request, paraphrasing Aidan | Move the existing connection and repo selection UI under a "Have GitHub?" prompt; keep CV auto-import and recruiter evidence logic unchanged. | Aman: check the revised profile flow |

Suggested types: `Rule confirmation`, `Product choice`, `Architecture`, `AI choice`, `Employee feedback`, `Test result`, `Scope cut`, `Assumption`, `Submission`.

## Copyable entry for a substantial decision

### [Date and Auckland time] — [Decision]

- **Context / problem:** ___
- **Evidence and source:** ___
- **Confirmed fact vs assumption/inference:** ___
- **Options considered:** ___
- **Choice and reason:** ___
- **Cost / limitation / risk accepted:** ___
- **Effect on MVP, contract, and demo:** ___
- **Owner / deadline:** ___
- **Condition that would change this decision:** ___

## Feedback handling

Record the question and answer accurately. Mark paraphrases as paraphrases. Do not publicly attribute private feedback without appropriate permission. Decide explicitly whether feedback changes the core, clarifies the demo, or belongs in the Parking Lot. Do not automatically treat enthusiasm as validation or add features during the feature freeze.
