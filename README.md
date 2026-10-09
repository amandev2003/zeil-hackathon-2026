# ZEIL Work Showcase

**ZEIL Work Showcase helps candidates present relevant work and recruiters review role-specific evidence faster.** It is Aman's ZEIL AI Hackathon 2026 prototype, inspired by the candidate experience and TalentSeeker workflow. It is independently built and is **not connected to ZEIL's systems**.

[Open the live prototype](https://zeil-hackathon-2026.vercel.app/) · [Candidate flow](https://zeil-hackathon-2026.vercel.app/) · [Recruiter flow](https://zeil-hackathon-2026.vercel.app/recruiter) · [Detailed app guide](frontend/README.md)

## The problem and the idea

A CV can list skills without showing the work behind them. A recruiter then has to inspect separate links and documents to understand how a candidate's experience relates to a role. GitHub can help software candidates, but it excludes people whose work is in hospitality, the arts, community projects, operations, and other fields.

Work Showcase lets a candidate import a CV, describe work they choose to share, attach supporting files or public links, and optionally import **public** GitHub repositories. The candidate can see which listed job requirements their profile appears to address. A recruiter can review the selected examples in one place, ask Gemini for a role-specific brief with checkable source excerpts, shortlist a candidate, and prepare an editable reply. The prototype supports a hiring conversation; it does not make a hiring decision.

## Try the end-to-end flow

1. Open the [candidate page](https://zeil-hackathon-2026.vercel.app/) and upload a text-based PDF, DOCX, or TXT CV. Review the extracted profile before continuing. A GitHub profile link in the CV triggers an optional import of public repositories.
2. Add a **Showcase your work** example from any field. State your own contribution, then optionally add a public link or supporting file. Choose which examples and repositories to show.
3. Continue to the candidate home and open **Why this job?** on an example role. The job card and detail panel use the same deterministic requirement-coverage score. AI analysis, when configured, adds passages and context without changing that score.
4. Open the [recruiter page](https://zeil-hackathon-2026.vercel.app/recruiter), choose the example project, and review the confirmed candidate alongside two **fictional, labeled** demo profiles. Generate a Gemini work brief for the confirmed profile, inspect its quoted evidence and caveats, then shortlist the candidate.
5. Open the shortlist and generate an editable reply draft. The recruiter can copy it into their own email client; the prototype never sends email.

The candidate/recruiter handoff and shortlist are browser-local. Use the app's navigation in the **same tab** to see the candidate you just created; opening the recruiter URL in a new tab starts with an empty local session.

## How it works

| Part | Approach |
| --- | --- |
| CV import | A Next.js route extracts text from PDF, DOCX, or TXT; the candidate reviews the resulting fields. Optional OpenAI extraction is a separate action. |
| Work evidence | Candidate-written examples and selected public GitHub data are combined for the job and recruiter views. Attached files remain in browser storage; their contents are not sent to Gemini. |
| Candidate score | Fixed keyword checks count how many listed job requirements appear in the profile and selected evidence. The score is a coverage indicator out of 10, **not** a probability, qualification judgment, or hiring score. |
| Recruiter AI | Gemini writes a role-specific brief and optional candidate comparison. The server checks response shape and verifies returned evidence quotes against supplied text. Unsupported claims and missing evidence are surfaced as limitations. |
| Shortlist | The shortlist and notes remain in the browser session. Gemini can draft a reply, which the recruiter reviews and copies manually. |

The app is a single Next.js/TypeScript project in [`frontend/`](frontend/). Route handlers keep API credentials on the server; the [API contract](shared/API_CONTRACT.md) describes the response shapes. There is no database, authentication service, vector database, or background agent.

## Run locally

Use Node.js 20.9 or later. From the repository root:

```powershell
cd frontend
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. The basic CV extraction, work showcase, candidate score, and browser-local workflow do not require an AI key. For Gemini recruiter actions, set `GEMINI_API_KEY` in the ignored `frontend/.env.local` and restart the server. `GEMINI_MODEL` defaults to `gemini-flash-latest`. Optional OpenAI actions use `OPENAI_API_KEY`; an optional `GITHUB_TOKEN` raises public GitHub API limits. Never commit real keys. When importing into Vercel, set the root directory to `frontend` and configure AI keys as server-side environment variables there. Local `.env.local` values are not transferred automatically; without a configured key, the corresponding AI action shows an error.

To verify a checkout:

```powershell
npm run typecheck
npm run build
node --test tests/*.test.mjs
```

See the [frontend guide](frontend/README.md) for file limits, supported attachments, endpoint details, and known error states. Fictional sample CVs are in [`examples/normal/`](examples/normal/).

## What was prepared and what was built on the day

Before 9 October 2026, Aman had a candidate-home UI, CV onboarding, public GitHub import, candidate-facing **Why this job?**, and initial term-based project suggestions. The hackathon work expanded this into a field-neutral **Showcase your work** flow and separate recruiter workspace, with Gemini-generated role briefs, evidence checks, candidate comparison, and shortlist reply drafts. The [decision log](PLAYBOOK/DECISION_LOG.md) records feedback and trade-offs.

This prototype was made with AI coding assistance. Aman chose the product direction and tested the workflow; the implementation uses third-party Next.js, React, `unpdf`, and `mammoth` packages. Aman did **not** write those libraries or ZEIL's original site or TalentSeeker code. The styling is an independent approximation of ZEIL's public branding; public ZEIL-hosted font files may load at runtime, with a fallback font if unavailable.

## Limits and responsible use

- The jobs, sample CVs, and two additional recruiter candidates are fictional. This is not a live ZEIL job feed, candidate database, or application system.
- GitHub account ownership, project authorship, candidate-written outcomes, and skill proficiency are not verified. A repository language or matching term is a clue to review, not proof of ability.
- An absent requirement is **unverified from the available evidence**, not proof that the candidate lacks the skill. AI ratings are uncalibrated prototype judgments and must not be used as automatic hiring decisions.
- Browser-local state does not sync across devices or users. Supporting files stay in browser storage; clearing the session can remove the working profile or shortlist.
- AI and GitHub requests can fail or be rate-limited. The UI shows explicit errors rather than inventing a successful result. The basic shortlisting reply is a separately labeled non-AI fallback.

Additional research and preparation notes remain in [`PLAYBOOK/`](PLAYBOOK/); they are context for this prototype, not an official ZEIL judging rubric.
