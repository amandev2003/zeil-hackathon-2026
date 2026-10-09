# Showcase Your Work — three-minute demo script

**Recording target:** 2:50–2:58. Keep your face visible on camera. Use a synthetic or consented candidate profile, the working local app, and a successful live Gemini brief. Do not show API keys. Rehearse the clicks once before recording; the times below include short pauses for the screen.

| Time | Show | Say |
| --- | --- | --- |
| **0:00–0:20** | Face and candidate profile starting screen | “A CV lists claims, but recruiters need evidence of actual work. GitHub helps developers; it excludes many others. **Showcase Your Work** lets any candidate present examples they control, and helps a recruiter interpret those examples for a specific role.” |
| **0:20–0:50** | Import the prepared CV; review fields; add one prepared work example | “Here’s a sample CV. Uploading it drafts a profile, which the candidate reviews rather than accepting blindly. In Showcase, they describe a project, explain their own contribution, and attach a file. GitHub is optional in the same section; a CV link imports public repositories automatically, and the candidate decides which to include.” |
| **0:50–1:05** | Candidate home; open a job card's **Why this job?** panel | “On a job card, **Why this job?** shows related profile passages and requirements needing stronger evidence. The number is keyword coverage, not a hiring prediction. It helps the candidate decide what to clarify.” |
| **1:05–1:55** | Recruiter home → **Projects** → role review → **Generate work brief with Gemini**; reveal an exact quote; optionally show shortlist draft | “On the recruiter home, Projects leads into this role review. Here are the candidate-selected examples. I ask Gemini for a role-specific brief. It explains potential relevance and cites an exact quote from each source. I can open the file or repository to check it. If I shortlist this candidate, the app drafts an editable reply to copy; it never sends email.” |
| **1:55–2:20** | Keep brief visible; point to evidence quote and a concise architecture note or README | “Behind it is one small pipeline: CV extraction, candidate-selected evidence, and a Gemini call. The server checks the response shape, maps every item to its source, and verifies each quote appears verbatim. A bad response returns an error instead of a made-up result. Scores and file checks are deterministic.” |
| **2:20–2:45** | In profile editor, select `examples/failure/spoofed-portfolio.pdf`; show rejection; then select a real PDF and show acceptance | “For our break-it test, this file is plain text disguised as a PDF, with an instruction to recommend the candidate. Upload rejects it because the contents do not match. A real PDF succeeds.” |
| **2:45–2:58** | Face; return to recruiter evidence view | “ZEIL could use this to make candidate evidence visible across professions. It is still a prototype: claims remain unverified and data is browser-local. Next I would validate it with candidates and recruiters.” |

## Recording cues

- Have the candidate profile and sample work text ready. Use the **same browser tab** when switching between candidate and recruiter pages; profile state is tab-local.
- Do not wait through a slow Gemini call on camera. Rehearse until the live request succeeds, then record the take. If it fails during the take, show the honest error and re-record; do not present a sample as a live result.
- The spoofed PDF is a harmless plain-text test file. Fill the required title, contribution, and description fields before clicking **Add work example**. Expected error: **“The selected file does not match its file type.”** The example should not be added. A real PDF should be accepted.
- Show the quote clearly and keep the browser zoom large enough to read. Do not call the candidate rating an accurate or fair hiring score.
- Keep the optional shortlist reply very brief if the model response runs long. The candidate → recruiter evidence path is the must-show flow.
- Watch the full exported video, confirm it is under three minutes with your face visible, upload it unlisted, then check playback in a private window before submission.
