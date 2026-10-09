# ZEIL TalentSeeker — public product research

**Reviewed:** 7 October 2026 (Auckland). This is research about ZEIL's own product pages and ZEIL-published announcements, not internal product documentation. Product numbers and capability statements below are ZEIL's public claims; they are not independently benchmarked here.

## What it is

ZEIL positions TalentSeeker as an AI-assisted **outbound talent sourcing and engagement product**, especially for hard-to-fill roles. Its message is “find talent others miss”: search beyond exact job-title and keyword matches, evaluate people against the fuller hiring brief, and carry promising people toward outreach and an existing ATS workflow. It is a sourcing tool for recruiters, not simply an applicant-tracking system or a generic CV screener. [ZEIL TalentSeeker product page](https://www.zeil.com/products/talentseeker)

ZEIL says TalentSeeker searches **800M+ profiles across 30+ sources** and ranks candidates against the full role brief. These are marketing statements about coverage and capability; the page does not provide a benchmark methodology, source-by-source coverage, or independent validation. [ZEIL TalentSeeker product page](https://www.zeil.com/products/talentseeker)

## Publicly described workflow

1. **Start with the role brief.** The product describes understanding the full brief, rather than relying only on exact titles or keywords.
2. **Discover and rank candidates.** Search its broader profile pool and surface candidates it says recruiters may miss in their usual tools.
3. **Review fit context.** Candidate summaries are described as explaining experience and fit against the brief. The page also advertises salary estimates and “approachability signals” to help prioritize contact. It does not publicly define how these estimates/signals are calculated or validated.
4. **Move toward contact.** The page advertises verified contact details, LinkedIn/email/bulk outreach, and adding candidates to an ATS.
5. **Continue the recruiter’s existing workflow.** ZEIL specifically describes TalentSeeker as a sourcing engine inside JobAdder, where recruiters can search and add shortlisted profiles to JobAdder in one click. The product page and a [ZEIL announcement about the JobAdder integration](https://www.linkedin.com/posts/zeil-jobs_xav-the-build-jobadder-x-talentseeker-activity-7506179590428684288-dp8-) emphasize reducing tool switching.

The product page includes recruiter testimonials about finding candidates they had not surfaced through their previous channels, reducing manual search work, and getting to shortlists faster. Testimonials illustrate the intended value proposition; they are not controlled product evaluations. [ZEIL TalentSeeker product page](https://www.zeil.com/products/talentseeker)

## How ZEIL sells the product

- **Problem:** recruiters repeatedly search narrow databases, refine filters, and manually assemble candidate pipelines, while strong candidates can be hard to find through usual channels.
- **Value:** broaden sourcing, find people based on role fit beyond matching words, make profile review quicker, and reduce the gap from discovery to contact.
- **Business case:** TalentSeeker argues that finding one missed candidate can justify the cost of the product.
- **Product-fit signal:** integration into JobAdder is prominent. Preserving the recruiter’s existing ATS workflow is part of the value, not just an implementation detail. [ZEIL TalentSeeker product page](https://www.zeil.com/products/talentseeker)

ZEIL has a public pricing page with Individual, Pro, and Enterprise tiers. The page differentiates seats, projects, exports/contact credits, recruiting instructions, collaboration, reporting, and support. Currency and plan limits can change; check the page directly rather than copying price figures into a demo. [ZEIL TalentSeeker pricing](https://www.zeil.com/talentseeker-pricing)

## What the AI appears to do — and what is not disclosed

**Explicit ZEIL wording:** “agentic search” that understands a role brief, searches beyond exact titles and keywords, evaluates and ranks candidates against the brief, and produces summaries of fit. ZEIL also describes salary estimates and approachability signals. The site frames its AI as supporting better human decision-making, not replacing it. [ZEIL TalentSeeker product page](https://www.zeil.com/products/talentseeker)

**Reasonable workflow inference:** a plausible system needs to interpret or structure role criteria, retrieve profiles from multiple sources, reconcile profile records, compare evidence with the brief, summarize results, and connect accepted people to outreach/ATS actions. That is a product-level inference from the described workflow. The marketing page does **not** establish which model, prompts, ranking algorithm, agent/tool architecture, data providers, thresholds, human review steps, or evaluation methods ZEIL actually uses. “Agentic” alone does not prove that it uses a particular LLM or autonomous multi-agent design.

Do not copy ZEIL's public coverage, fit, speed, cost-savings, or data-quality claims as your own unless the event challenge supplies supporting evidence and a valid way to test them. Hiring affects people; a one-day prototype should make its role in the decision clear and keep final judgment with a human.

## Implications for the hackathon

If Friday's challenge relates to hiring or recruitment, do not assume that “AI candidate search and ranking” is novel: that is central to TalentSeeker's public positioning. Likewise, profile fit summaries, salary estimates, candidate prioritization, outreach, and an ATS handoff are already in its described product territory. First ask ZEIL staff where their real workflow still has friction; the public page cannot tell us the internal roadmap or current gaps.

A potentially complementary direction—**only if the challenge and staff feedback support it**—would be a hiring-brief clarification step: detect vague or conflicting criteria, ask the hiring manager one focused question, and return a structured draft brief for a recruiter to review before sourcing. That uses an LLM for semantic interpretation, but leaves approval and candidate decisions to people. Whether it duplicates internal functionality is unknown and should be checked with ZEIL employees before choosing it.

More generally, the product suggests a useful AI demo pattern: **interpret a real brief → surface relevant evidence → explain why it matters → let a person choose the next action**. The AI's contribution is visible, the evidence is inspectable, and the user retains control. This is an inference from the public workflow, not a statement about ZEIL's implementation or judging criteria.

## Questions worth asking the ZEIL team

- Which part of the sourcing-to-ATS workflow still takes the most repeated manual work?
- When TalentSeeker says “fit” or “approachability,” what evidence does the recruiter see, and how should they interpret it?
- How do teams handle incomplete or conflicting role briefs before candidate search?
- What matters most when connecting an AI result to an ATS: identity matching, evidence, consent/contact details, deduplication, or preserving recruiter context?
- Which profile sources are useful in New Zealand, and how do freshness and coverage vary by market/role?
- What should a prototype show when a candidate has sparse, outdated, or contradictory information?
- What evaluation or human review is required before using AI signals in a hiring decision?

## Sources

- [TalentSeeker — ZEIL product page](https://www.zeil.com/products/talentseeker) — product positioning, workflow claims, candidate context, contact actions, JobAdder positioning, testimonials, and human-decision-support statement.
- [TalentSeeker — ZEIL pricing](https://www.zeil.com/talentseeker-pricing) — current public plan structure and tier comparison.
- [ZEIL announcement: TalentSeeker integration in JobAdder](https://www.linkedin.com/posts/zeil-jobs_xav-the-build-jobadder-x-talentseeker-activity-7506179590428684288-dp8-) — ZEIL's description of the integration and candidate-to-pipeline flow.
