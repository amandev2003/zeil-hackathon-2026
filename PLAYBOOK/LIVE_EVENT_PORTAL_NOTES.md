# Live ZEIL Hackathon portal notes — 9 October 2026

Sources: [hackathon.zeil.com](https://hackathon.zeil.com/), read at about 10:07 NZ time, plus the user-provided **Gemini quickstart.pdf**, **Bonus challenges.pdf**, and **Pack 28 · ZEIL Hackathon.pdf**. These current-year instructions override earlier preparation estimates. Recheck the live portal and bonus document at 13:00 for the midpoint drop and before submission; a downloaded PDF will not update itself. The pack PDF contains the event key and links, not a separate project brief. Do not copy a Gemini key or WiFi password into this file.

## Brief and judging

- Open brief: choose **one** project and one real user problem. Any idea, language, framework, library, AI tool, or coding assistant is allowed. Hiring relevance is rewarded but not mandatory.
- Judging: **Idea 25**, **working features 25**, **approach 30**, **explanation 20** = 100 base points. Optional bonuses add up to **+50**.
- Approach is the largest category: show why this idea, how it was broken down, decisions, trade-offs, what was tried or cut, and how AI was used. The three-minute video must make this understandable.
- Solo submission and code; talking through ideas with other participants and asking ZEIL staff for help are allowed.
- Start a **new private repository at the event**. Libraries, templates, and starter kits are allowed. The README must say what Aman did **not** write. Copying the prebuilt workspace into a new event repo therefore needs clear disclosure.

## Live checkpoints (NZ time)

| Time | Portal checkpoint |
| --- | --- |
| 10:10 | Idea picked, Gemini key works through own code, private repo shared, first commit pushed |
| 10:36 | One-sentence product scope and one must-show feature locked; at most two nice-to-haves |
| 12:06 | Core feature works end to end locally and is pushed |
| 12:30 | Lunch |
| 13:00 | Halfway check and **midpoint drop +25** revealed on portal/inbox |
| 13:54 | Optional early deployment and fitting bonus work |
| **14:48** | **Feature freeze: fixes, polish, README only** |
| 15:16 | Six-line script, video recorded (3 minutes maximum, face on camera), uploaded unlisted, private-window playback checked |
| 15:42 | Target for completed submission |
| **16:00** | **Hard submission deadline; no late entries** |

## Gemini and deployment

- The event supplies a Gemini key in the private pack. It is for **the product**, not Codex, Cursor, Claude Code, Gemini CLI, or other coding agents. Shared quota is monitored; a runaway key may be paused.
- The event quickstart uses `gemini-flash-latest` for the first product call. It suggests Flash for speed and shared-quota efficiency, with Pro only when the task needs it. A 429 means shared quota is busy: back off rather than retrying rapidly.
- Put the key server-side in an ignored local `.env` and in host environment variables if deployed. Never put it in browser code or a repository. Before pushing, search tracked files for the Gemini key prefix specified on the portal.
- The portal permits other services on free tiers, but says the demo must not depend on something paid. A personally funded OpenAI call should therefore not be the sole required demo path without organizer clarification. The existing Luna path remains a prototype option, not an event requirement.
- A public deployment is **optional**. The +10 Ship it bonus requires a working public URL with no install or login, or a documented test login. Deploy early if pursuing it.

## Optional bonuses

Only claim bonuses that fit the product, and show each in the video with a timestamp or repository file. Judges give full, half, or zero points, capped at +50 overall.

| Bonus | Points | Evidence needed |
| --- | ---: | --- |
| Midpoint drop | +25 | Prompt revealed at 13:00; details unknown beforehand |
| Built for hiring | +20 | Recruiter, hiring manager, or job-seeker problem and time-saving moment |
| Live | +15 | Real-time speech/camera/screen interaction shown running |
| Two brains | +15 | Two model roles and a meaningful hand-off |
| Ship it | +10 | Working public URL |
| Hands | +10 | Gemini selects a real function/tool and its result appears |
| Grounded | +10 | Answer uses real sources with clickable citations |
| Prove it works | +10 | At least 10 expected-result test inputs, scoring script, and a measured before/after change |
| Break it, fix it | +10 | Prompt-injection/malicious-input attack demonstrably fails after defense |
| Eyes and ears | +5 | Gemini uses useful PDF, image, audio, or video input live |
| Strict shapes | +5 | Gemini schema-conformant JSON consumed by code, with bad-output handling |

The portal also displays a “+100 Free points” button, which conflicts with its stated +50 bonus cap. Do not count it in planning without organizer clarification.

## Submission

1. **Video:** at most three minutes, Aman's face on camera. Suggested structure: 0:00–0:20 user/problem, 0:20–1:50 live working demo, 1:50–2:40 approach/AI/trade-offs, 2:40–3:00 next week. Upload unlisted to YouTube/Loom or link-accessible Drive; verify in a private window.
2. **Private repository:** share with `mustafa.sheikh@zeil.com` (GitHub collaborator; GitLab Reporter). README: one-line product, startup, architecture, what Aman did not write, Aman's name. Verify no key is tracked or shown in video.
3. **Submission form:** provide video link, repo link, live URL if claiming Ship it, bonus claims with evidence locations, and pack number **28**. Resubmission is allowed; latest entry counts. Submit before 16:00.

The portal is an open brief. The introduction transcript's reference to “eight projects” is not an instruction to complete or choose from eight options on the portal page that was reviewed.
