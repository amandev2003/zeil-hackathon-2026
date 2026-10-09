# Candidate evidence prototype contract

This contract covers the candidate profile, **Why this job?**, and the event-day recruiter work brief. The sample roles and CV are fictional. User-uploaded CV, candidate-written work examples, and public GitHub inputs are real only when supplied by the user.

## Recruiter candidate ranking

`POST /api/recruiter/rank` accepts `{ roleText, candidates }` with a 40–3000 character role and exactly three distinct profiles. Each profile supplies an ID, headline, summary, experience, skills, and up to four candidate-selected work example or project names/descriptions. The browser sends one confirmed profile and two explicitly fictional demo profiles. It does not send names, contact details, CV files, private repositories, or GitHub tokens. The Gemini key stays on the server.

Success returns `{ id, status: "success", model, ratings: [{ candidateId, rating, reason, evidence, unknowns }], limitations }`. Gemini generates each 1–10 comparative rating. The server validates one rating per candidate, bounds the numbers and text, and checks that every evidence quote occurs verbatim in that candidate's supplied professional text. It then sorts ratings descending. If the provider fails or evidence validation fails, the endpoint returns an explicit error rather than a fallback score. Ratings are uncalibrated prototype judgments for the entered role, not hiring decisions or proof of proficiency. Missing evidence remains unknown.

The ranking call has a 65-second server timeout and a 70-second browser timeout. The prompt requests concise reasons and evidence to reduce response work. A timeout is shown as an error, and the user can retry; it never becomes a successful score.

## Shortlist reply draft

`POST /api/recruiter/shortlist-message` accepts `{ candidateId, firstName, roleTitle, headline }` after a recruiter opens a candidate from the local Shortlisted section. It sends only these professional details to Gemini; no CV file, email address, or contact information is included. Success returns `{ id, status: "success", model, subject, body }`. The subject and body are editable before the recruiter copies them. The app never sends the message. Provider, timeout, and invalid-output failures display explicit errors with a retry option. A separately labeled **basic template** can be selected in the UI; it is not presented as Gemini output. A copied draft still requires human review before use; the local shortlist is not a real ZEIL hiring decision.

## Profile import

`POST /api/profile/from-cv` accepts multipart form data with one `file` (`.pdf`, `.docx`, or `.txt`, maximum 5 MB). It extracts text server-side and returns a reviewable draft, not a published profile. The default `basic` mode uses visible parsing heuristics and labels all fields as unconfirmed. If `mode=ai` is supplied, it uses a configured server-side OpenAI model for structured extraction and returns an explicit configuration/provider error rather than silently switching modes.

Success: `{ id, profileId, status: "success", mode: "basic" | "ai", draft: { name, headline, summary, experience, suggestedSkills }, githubProfileUrl, warnings }`. `githubProfileUrl` is a normalized public profile URL or `null`, detected from CV text and, where available, PDF link annotations or DOCX hyperlinks. Repository URLs and GitHub site pages are not treated as candidate profiles. The browser supplies the same `profileId` to imports and later job comparison, then lets the candidate edit and confirm the draft. `id` identifies the request; `profileId` identifies the in-page candidate record. Raw CV text is not persisted by the server.

`POST /api/profile/github` accepts `{ "profileUrl": "https://github.com/username", "profileId": "..." }`. The server reads only public GitHub REST API data. It discovers public repositories with pagination (up to a safety limit of 10,000), retains basic name, description, primary language, topics, URL, and activity metadata for each, then selects at most `GITHUB_MAX_DETAILED_REPOS` recent original non-archived repositories for README, full language, tree, recent-commit, and contributor detail. It returns `{ id, profileId, status: "success", profile, repositories, coverage, warnings }`. The token is optional for public data, stays server-side when set, and unauthenticated calls have lower rate limits. Skipped detail is marked as skipped, never represented as absent evidence. The candidate chooses which projects appear in the profile and recruiter preview. The job panel separately suggests up to four active original public repositories from all discovered repos, using a deterministic term-overlap function; suggestions are labeled when the candidate has not selected them for the profile. No GitHub metric or project suggestion is a skill score or proof of authorship.

Errors for both actions use `{ id, status: "error", code, message }` and an appropriate HTTP status. The browser never silently substitutes sample data for a failed real import.

When a CV contains a GitHub profile URL, the browser automatically calls `POST /api/profile/github` after CV extraction. Import failures are visible and do not erase the CV draft. Automatically imported repositories start unselected, so the candidate can choose which to show recruiters.

The browser-only confirmed profile also holds `workExamples: [{ id, title, contribution, description, sourceUrl, attachment?, selected }]`, with at most six candidate-written examples. `sourceUrl` is optional; when supplied, it must be a public HTTPS link. An optional attachment can be a PDF, DOCX, PPTX, XLSX, TXT, CSV, PNG, JPG, or WEBP file up to 5 MB. The profile stores only the attachment's name, canonical type, and size; the bytes are kept in browser IndexedDB under the profile/example ID and opened from the same browser. Files are not uploaded to the server or sent to Gemini, and their contents are not used in scores or AI summaries. Only selected examples are shown to recruiters or sent as candidate-written text in job comparisons and Gemini calls. Descriptions and contributions are self-reported, not independently verified. The profile and GitHub import live in this tab's session storage; there is no server-side candidate database.

## Job comparison

`POST /api/why-this-job` is the only analysis endpoint. The browser sends a role ID, role text, editable candidate profile text, up to eight exact requirement excerpts from the role text, and a mode:

```json
{
  "profileId": "candidate_uuid",
  "jobId": "role-1",
  "jobText": "...",
  "profileText": "...",
  "requirements": [{ "quote": "Experience with React and TypeScript", "terms": ["React", "TypeScript"] }],
  "mode": "preview"
}
```

`preview` checks for listed terms in the submitted profile text. It is clearly labeled as a simple local demonstration, not AI or a verified skill assessment. `ai` calls the configured OpenAI model for semantic interpretation. No failed AI request silently becomes a preview result.

Success uses the same shape for both modes:

```json
{
  "id": "UUID",
  "profileId": "candidate_uuid",
  "jobId": "role-1",
  "status": "success",
  "mode": "preview",
  "summary": "...",
  "strengths": [{ "jobQuote": "...", "profileQuote": "...", "explanation": "..." }],
  "unverified": [{ "jobQuote": "...", "explanation": "..." }],
  "nextStep": "...",
  "limitations": ["..."]
}
```

`jobQuote` must appear verbatim in `jobText`. `profileQuote` must appear verbatim in `profileText`. In AI mode, a quoted passage can be partially related without establishing the whole requirement; the UI labels it for review and shows the model's explanation. Unverified means no usable passage was returned and does not prove the person lacks the skill. No score, probability, suitability verdict, or automated hiring decision is returned.

The UI derives a local 0–10 **profile evidence** score from `10 × (requirements with keyword-preview matches ÷ listed requirement count)`, rounded to one decimal. Job cards and the open panel use the same deterministic check on the profile text; AI interpretation adds related passages and explanations but does not change the score. The endpoint never returns a score. This number describes keyword evidence coverage only, not skill, eligibility, or hiring suitability. If there are no requirements or profile text, the UI shows no score.

Errors return `{ "id": "UUID", "status": "error", "code": "...", "message": "..." }`, with HTTP 400 for invalid input, 503 for missing model configuration, 504 for timeout, and 502 for provider or model-output failures. Loading always ends in a result or visible error. The confirmed candidate profile persists only in this browser tab's session storage; sample job edits and saved roles remain page-local.

The live request sends the entered profile and role text to OpenAI. Do not enter private candidate data without permission. The preview path stays local to the Next.js server.

## Recruiter work brief

`POST /api/recruiter/evidence-brief` accepts `{ profileId, roleText, items }`. `roleText` is 40–4000 characters. `items` contains one to four displayed work examples or public GitHub projects. Each item has `id`, `kind: "candidate" | "github"`, title, description, optional candidate-reported contribution, optional HTTPS source URL, and up to four matched role terms. Candidate-selected manual examples are included first; remaining slots are filled by the deterministic public GitHub shortlist. A candidate can use the brief without GitHub. No raw CV, private repository, or GitHub token is sent.

Success: `{ id, profileId, status: "success", model, overallSummary, items: [{ itemId, summary, relevance, evidenceQuote }], limitations }`. Every returned item ID must match a supplied item exactly once, and every `evidenceQuote` must appear verbatim in that item's supplied title, description, contribution, or matched terms. Model text that fails validation returns an explicit error. The UI labels candidate reports versus public GitHub metadata and links the source when supplied. There is no score, verified authorship claim, or hiring verdict. Errors use `{ id, status: "error", code, message }`, including invalid input, missing key, shared-quota limit, timeout, and provider/model-output failures.
