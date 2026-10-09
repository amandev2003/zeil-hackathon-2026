# Start here

**Hackathon day:** The prototype now includes a field-neutral **Showcase your work** flow, with optional public GitHub import, a unified recruiter evidence brief, CV onboarding, and **Why this job?**. Read [live portal notes](PLAYBOOK/LIVE_EVENT_PORTAL_NOTES.md) before the earlier prep playbook; current organizer rules and times take precedence. Run the app from `frontend/` using its README.

This is Aman’s ZEIL AI Hackathon preparation workspace. It contains research notes, a day-of playbook, planning worksheets, agent instructions, presentation templates, a candidate-home UI scaffold, and an exploratory candidate-evidence prototype. The prototype includes CV import, optional public GitHub evidence, **Why this job?**, and a recruiter preview. Its sample jobs and test CVs are fictional and it does not connect to ZEIL. Keep the actual challenge open until ZEIL releases it at 10:00 on Friday 9 October 2026.

## Open this knowledge workspace

Open this folder in VS Code: `work/zeil-hackathon-2026`. Begin with `README.md`, then skim `AGENTS.md` so any later Codex session keeps the user in control of product scope. To preview the candidate-home scaffold, follow `frontend/README.md`; confirm organizer rules about prepared code before using it at the event.

Before Friday, confirm with the organizers which starter assets and AI tools are allowed, eligibility/team rules, API/data/deployment constraints, submission destination and format, and deadline timezone. Treat the event schedule and insider reports here as supplied research, not official rules or guaranteed judging criteria.

## When the challenge drops

1. Copy `PLAYBOOK/CHALLENGE_WORKSHEET.md` to `PLAYBOOK/CURRENT_CHALLENGE.md` and fill it in from the prompt. Read the challenge twice and separate confirmed constraints from assumptions.
2. Generate and score five product ideas. Complete the Friday Idea Gate and choose one useful end-to-end user flow before any implementation.
3. Review `PROJECT_STARTER_SPEC.md` and update its example API contract for the chosen flow. Only start the project when Aman explicitly chooses the idea and asks to build it.
4. Build the happy path, then test ordinary, difficult/incomplete, and failure inputs. Freeze features at 3:15 pm Auckland time; follow `PLAYBOOK/SUBMISSION_CHECKLIST.md` through submission.

## Files to keep handy

- `PLAYBOOK/ZEIL_HACKATHON_PLAYBOOK.md` — evidence, strategy, day plan, AI choices, demo and networking.
- `PLAYBOOK/TALENTSEEKER_RESEARCH.md` — ZEIL’s public product workflow and implications for ideas if the challenge involves hiring.
- `PLAYBOOK/CHALLENGE_WORKSHEET.md` — copy when the unknown prompt arrives.
- `PLAYBOOK/SUBMISSION_CHECKLIST.md` — feature freeze to 4:00 submission.
- `PROJECT_STARTER_SPEC.md` — proposed generic structure and implementation requirements for later.
- `templates/README_TEMPLATE.md` and `templates/DEMO_SCRIPT.md` — reuse after a product is chosen.
- `PLAYBOOK/DECISION_LOG.md` and `PLAYBOOK/PARKING_LOT.md` — record tradeoffs and keep extras out of scope.
