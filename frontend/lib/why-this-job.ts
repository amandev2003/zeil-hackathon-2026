import type { WhyThisJobRequest, WhyThisJobResult } from "../types/why-this-job";

function profileSentences(profileText: string): string[] {
  return profileText.split(/\n+|(?<=[.!?])\s+/).map((line) => line.trim()).filter(Boolean);
}

export function buildKeywordPreview(input: WhyThisJobRequest, id: string): WhyThisJobResult {
  const sentences = profileSentences(input.profileText);
  const strengths: WhyThisJobResult["strengths"] = [];
  const unverified: WhyThisJobResult["unverified"] = [];

  for (const requirement of input.requirements) {
    const evidence = sentences.find((sentence) =>
      requirement.terms.every((term) => sentence.toLocaleLowerCase().includes(term.toLocaleLowerCase()))
      && !/\b(no|not|never|without|lack|haven't|have not|don't|do not)\b/i.test(sentence),
    );

    if (evidence) {
      strengths.push({
        jobQuote: requirement.quote,
        profileQuote: evidence,
        explanation: "These terms appear together in the sample profile. Check that the example reflects your actual experience.",
      });
    } else {
      unverified.push({
        jobQuote: requirement.quote,
        explanation: "This requirement is not evidenced by the words in the submitted profile. It may still be a skill you have.",
      });
    }
  }

  const firstGap = unverified[0]?.jobQuote;
  return {
    id,
    profileId: input.profileId,
    jobId: input.jobId,
    status: "success",
    mode: "preview",
    summary: `This simple preview found profile wording for ${strengths.length} of ${input.requirements.length} listed requirements. It does not assess your ability or suitability.`,
    strengths,
    unverified,
    nextStep: firstGap
      ? `For “${firstGap}”: add a specific example if you have experience, or choose a small project to explore it.`
      : "Review the full role and keep your profile examples specific before applying.",
    limitations: ["Keyword preview only. It checks submitted wording, not skill level or job suitability."],
  };
}
