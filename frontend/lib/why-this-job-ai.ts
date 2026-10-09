import type { WhyThisJobRequest, WhyThisJobResult } from "../types/why-this-job";

type Assessment = { requirementId: string; profileQuote: string; explanation: string };

function shortText(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text.length > 0 && text.length <= max ? text : null;
}

function verifiedProfileQuote(source: string, proposed: string): string | null {
  const quote = proposed.trim();
  if (quote.length < 2 || quote.length > 500) return null;
  const pattern = quote.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
  return new RegExp(pattern, "iu").exec(source)?.[0] ?? null;
}

export function buildAiAnalysis(input: WhyThisJobRequest, draft: unknown, id: string): WhyThisJobResult | null {
  if (!draft || typeof draft !== "object") return null;
  const assessments = (draft as { assessments?: unknown }).assessments;
  if (!Array.isArray(assessments) || assessments.length === 0 || assessments.length > input.requirements.length * 2) return null;

  const byId = new Map<string, Assessment>();
  for (const entry of assessments) {
    if (!entry || typeof entry !== "object") continue;
    const item = entry as Record<string, unknown>;
    if (typeof item.requirementId !== "string" || !/^r[1-8]$/.test(item.requirementId) || byId.has(item.requirementId)) continue;
    if (typeof item.profileQuote !== "string" || item.profileQuote.length > 500) continue;
    const explanation = shortText(item.explanation, 300);
    if (!explanation) continue;
    byId.set(item.requirementId, { requirementId: item.requirementId, profileQuote: item.profileQuote, explanation });
  }
  if (byId.size === 0) return null;

  const strengths: WhyThisJobResult["strengths"] = [];
  const unverified: WhyThisJobResult["unverified"] = [];
  input.requirements.forEach((requirement, index) => {
    const assessment = byId.get(`r${index + 1}`);
    const evidence = assessment ? verifiedProfileQuote(input.profileText, assessment.profileQuote) : null;
    if (assessment && evidence) {
      strengths.push({ jobQuote: requirement.quote, profileQuote: evidence, explanation: assessment.explanation });
    } else {
      unverified.push({
        jobQuote: requirement.quote,
        explanation: assessment?.profileQuote.trim()
          ? "The AI suggested an excerpt, but it could not be verified in the submitted profile. Review this requirement yourself."
          : assessment?.explanation ?? "The AI did not return verifiable evidence for this requirement. Review your profile and the role yourself.",
      });
    }
  });

  const firstGap = unverified[0]?.jobQuote;
  return {
    id,
    profileId: input.profileId,
    jobId: input.jobId,
    status: "success",
    mode: "ai",
    summary: `The AI found ${strengths.length} exact profile ${strengths.length === 1 ? "passage" : "passages"} that may relate to the ${input.requirements.length} listed requirements. Check whether each passage demonstrates the full requirement; ${unverified.length} ${unverified.length === 1 ? "requirement has" : "requirements have"} no quoted passage.`,
    strengths,
    unverified,
    nextStep: firstGap
      ? `For “${firstGap}”, add a specific example if you have one, or discuss how you would build that experience.`
      : "Review the role and keep your profile examples specific before applying.",
    limitations: ["An exact quote verifies wording only, not the claim or a complete match to the role. AI interpretation may miss context. A missing profile mention is not proof that a skill is missing."],
  };
}
