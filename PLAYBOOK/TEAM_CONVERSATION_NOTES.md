# Hackathon team conversation — 9 October 2026

Source: Aman's supplied transcript of a live conversation with Marcus and Emil Sunny. The automatic transcription contains errors and does not reliably identify which named person corresponds to each numbered speaker. These are conversation notes, not official challenge requirements or judging criteria. Paraphrases below should be checked against the recording before public attribution.

## What was said

- A team member said ideas can be broad. A hiring-related idea would be relevant and may receive bonus points; they emphasized how participants think about the problem. Confirm any bonus against the written event rules before citing it as a formal criterion.
- A team member described a current AI difficulty: LLM outputs can vary for the same input. Free-form scores out of 10 may shift between runs, which is a problem when assessing candidates consistently and fairly. They mentioned adding guardrails to standardize evaluations.
- Aman described the GitHub concept as an additional view of a candidate's selected public projects, with concise project summaries and links for recruiters. The team raised the limitation that private repositories are not visible and asked whether GitHub integration would be needed. Aman clarified that private or confidential work can remain on a CV and be discussed in interview; GitHub is supplementary evidence, not the whole evaluation.
- The team demonstrated TalentSeeker's conversational search and keyword search. A recruiter can specify role, seniority, sector/technology, skills, and must-have versus nice-to-have criteria. The product displays candidate ratings and explanations for unmet criteria.
- When asked about gaps, a team member mentioned keeping candidate information up to date and lacking a clear candidate engagement tracker. They wanted a table that makes sent messages and candidate opens/read status easier to see.

## Implications for the current prototype

- Keep the selected GitHub feature focused on **candidate-controlled, public project evidence**. Say clearly when project ownership, contribution, recency, or private work cannot be verified from the available data. Do not present GitHub activity as a complete measure of ability.
- Avoid an LLM-generated numeric hiring score. Continue using deterministic project selection and require the LLM brief to cite exact supplied evidence; label missing evidence instead of treating absence as a skill gap or rejection.
- Explain how the brief helps a recruiter review relevant projects quickly while preserving links for human inspection. The role-specific project view complements TalentSeeker's existing candidate search and reasoning; it should not claim to replace them.
- Candidate freshness and engagement tracking are separate product opportunities. They are **not** additions to today's agreed GitHub MVP without Aman's explicit scope change.

## Demo wording to consider

“Candidates choose which public projects represent their work. For each role, we surface the most relevant projects and a short recruiter brief grounded in repository evidence, with links to inspect the source. It is supporting evidence, not an automated hiring verdict.”
