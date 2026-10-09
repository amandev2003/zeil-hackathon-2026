# Showcase your work — ZEIL Hackathon prototype

A candidate can showcase work from any field, with optional public links, while software candidates can also import public GitHub projects. Selected examples feed **Why this job?** and a recruiter-facing Gemini work brief with exact source-text evidence. The recruiter can compare one confirmed profile with two clearly labeled fictional profiles against an example role. This is decision support, not a hiring decision, and is not connected to ZEIL.

The listings and sample CVs are fictional. Search and save work only in the page. The Copilot, message, notification, and preference actions remain placeholders. There is no login, database, or job application submission. The confirmed profile and recruiter notes are kept in this browser tab's session storage so the separate pages work together; they are not shared with ZEIL and disappear when that tab's session ends.

## Run locally

From this `frontend` folder:

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use `Ctrl+C` to stop the development server. Node.js 20.9 or later is required by the current Next.js documentation; this workspace was prepared with Node.js 24.21.0.

## Try the complete flow

1. The prototype opens on **Create your profile** before the candidate home. Upload a text-based PDF, DOCX, or TXT CV under 5 MB. The file is parsed on the local Next.js server and a **basic text draft** is filled in. Review and edit every field. Scanned PDFs need OCR and return a clear error.
2. Add up to six **Showcase your work** examples: title, your own contribution, short description, and an optional public HTTPS link or supporting file. Supported files are PDF, DOCX, PPTX, XLSX, TXT, CSV, PNG, JPG, and WEBP, up to 5 MB each. They are stored in this browser's IndexedDB and can be opened from the candidate and recruiter views in the same browser; the file bytes are not sent to Gemini or included in scoring. Select which examples appear to recruiters and in job comparisons. These descriptions are self-reported and not verified. If the CV contains a GitHub profile link, its public repositories import automatically; otherwise the link can still be entered manually. The extractor collects deeper details for up to three recent original repositories by default. Automatically imported repositories begin unselected so you can choose which to show. GitHub is one source of work evidence, not a requirement. Only select skills you can explain; repository languages are suggestions, not ratings.
3. Click **Continue to ZEIL** after a successful CV import and name review. The candidate home then greets you by first name. Open **Recruiter workspace** to move to `/recruiter`, a matching home layout with a **Projects** section. Open the example project to reach `/recruiter/project`, the existing candidate-review page. The profile stays in this browser tab's session storage so navigation and refresh work; it is not an account or server-side record.
4. Each fictional job card displays a **Profile evidence** score out of 10, calculated from the fraction of its listed requirements found by a fixed keyword check of the confirmed profile text, selected work examples, and selected public project descriptions. With unchanged profile text, the same score appears in **Why this job?** after sample or AI analysis; editing that text can change it. AI passages add context but do not change the scoring method. It is a keyword-coverage indicator, not a probability or measure of suitability. The panel shows up to four selected work examples ordered by visible role-term overlap and separately suggests up to four public GitHub projects. A work example with no obvious overlap is labeled accordingly; suggested repositories that the candidate did not select are also labeled.
5. In the recruiter project, compare the current confirmed profile with two fictional demo candidates. Edit the example role, then click **Rate & rank with Gemini**. Ratings appear only after a successful model call and include exact source-text quotes and unevidenced requirements; they are uncalibrated prototype judgments, not hiring decisions. The confirmed profile has a separate **Generate work brief with Gemini** action that works with selected manual examples, public GitHub suggestions, or both. It sends up to four displayed items and validates that each returned evidence quote appears in the supplied item. Fictional candidate project summaries are hardcoded and labeled. Shortlists and notes remain local to this tab. Open **Shortlist**, then **Open & draft reply** on a candidate to get an editable Gemini shortlisting email draft. Use **Copy email draft** to take it into your own email client; the app never sends it. Failed Gemini calls show errors; **Use basic template** is a separately labeled non-AI backup.
6. Optionally choose **Improve extraction with AI** for CV fields or **Analyse with AI** for semantic job comparison after configuring OpenAI. These earlier exploratory actions remain separate from the main Gemini recruiter brief.

For the event feature, put `GEMINI_API_KEY` from the private pack in an ignored `.env.local` in this folder. `GEMINI_MODEL` defaults to `gemini-flash-latest`. Restart the dev server after changing environment variables. The key stays server-side. The ranking action sends the edited role, the confirmed profile's professional text and up to four selected work examples or projects, and two fictional profiles to Gemini. The separate work brief sends the role text and up to four displayed candidate-written examples or public repository descriptions. Existing OpenAI CV/job actions are optional and use separate `OPENAI_API_KEY` and `OPENAI_MODEL` settings. GitHub extraction works for public data without a token, but unauthenticated API requests are limited per IP. Successful imports are cached in the running server for 15 minutes; the cache clears when the server restarts. Set `GITHUB_TOKEN` server-side in `.env.local` if needed, using a token without private-repository access for this prototype.

The endpoints and response shapes are documented in `../shared/API_CONTRACT.md`. This is exploratory code made before the challenge; confirm organizer rules before using prepared code on the day. The GitHub URL is candidate-provided and account ownership is unverified. Public GitHub activity and language bytes do not prove authorship or proficiency. A requirement absent from the available evidence is **unverified**, not a confirmed skill gap.

Project suggestions use transparent keyword overlap only. A term match does not prove that the candidate built the feature. Gemini writes the work brief and rates the optional three-candidate comparison; its outputs are schema-checked against exact supplied evidence excerpts. Candidate-written descriptions, outcomes, account ownership, and individual authorship are not verified.

## Prepared code and limitations

The candidate-home UI, CV onboarding, GitHub import, candidate **Why this job?** panel, and initial term-based project suggestions were prepared before the 9 October event. The recruiter role brief, Gemini integration, evidence validation, and separate recruiter workspace were added during the event. The UI is an original prototype inspired by ZEIL's public candidate and TalentSeeker workflows; it is not ZEIL's code. External libraries include Next.js, React, `unpdf`, and `mammoth`. There is no authentication, database, cross-device persistence, live ZEIL job feed, or verified GitHub ownership. Sample CV and job content are fictional.

The candidate and recruiter pages now use the public ZEIL site's observed violet/pale-lavender palette and Basel Grotesk typeface. The prototype loads the public site's hosted font files at runtime; if those assets are unavailable, it falls back to Arial. This styling is an independent approximation of the public brand, not ZEIL's source code.

## Useful places to start

- `app/page.tsx` — page entry point.
- `components/CandidateHome.tsx` — sample jobs, page sections, shared in-page profile state.
- `components/CandidateProfilePanel.tsx` — CV import, candidate-controlled work examples, optional GitHub import, recruiter preview.
- `app/recruiter/page.tsx` and `components/RecruiterHome.tsx` — recruiter home and its Projects section.
- `app/recruiter/project/page.tsx` and `components/RecruiterWorkspace.tsx` — existing recruiter review and local shortlist.
- `components/ShortlistDraft.tsx` and `app/api/recruiter/shortlist-message/route.ts` — editable Gemini shortlisting reply and copy action.
- `lib/recruiter-session.ts` — tab-local handoff of the confirmed candidate profile and public GitHub data.
- `lib/work-attachments.ts` and `components/WorkAttachmentLink.tsx` — browser-local supporting files and links in candidate/recruiter views.
- `components/WhyThisJobPanel.tsx` — editable profile and explanation panel.
- `lib/role-evidence-score.ts` — local evidence-coverage score shared by job cards and the explanation panel.
- `app/api/profile/from-cv/route.ts` — PDF/DOCX/TXT text extraction and optional structured AI draft.
- `app/api/profile/github/route.ts` and `lib/github.ts` — public GitHub discovery and bounded detail extraction.
- `lib/project-recommendations.ts` — role-specific, deterministic top-four GitHub project shortlist.
- `components/RecruiterEvidenceBrief.tsx` and `app/api/recruiter/evidence-brief/route.ts` — one Gemini work brief for manual examples and public GitHub projects, with schema/evidence validation and explicit failure states.
- `lib/recruiter-demo-candidates.ts` and `app/api/recruiter/rank/route.ts` — two labeled fictional profiles and the Gemini candidate ranking action.
- `app/api/why-this-job/route.ts` — one API action for labeled sample comparison and optional live AI analysis.
- `app/globals.css` — visual tokens, responsive layout, and component styles.

`../examples/normal/sample-cv.txt` and its PDF/DOCX equivalents are fictional fixtures for local testing. Run `node scripts/make-cv-fixtures.cjs` to regenerate the latter two. No authentication, database, validated hiring score, or job application submission is implemented.
