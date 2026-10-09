import { buildKeywordPreview } from "./why-this-job";
import type { JobForAnalysis } from "../types/why-this-job";

export type RoleEvidenceScore = {
  value: number;
  evidenced: number;
  total: number;
};

export function scoreEvidenceCount(evidenced: number, total: number): RoleEvidenceScore | null {
  if (!Number.isInteger(evidenced) || !Number.isInteger(total) || total < 1 || evidenced < 0 || evidenced > total) return null;
  return { value: Math.round((evidenced / total) * 100) / 10, evidenced, total };
}

export function scoreRoleEvidence(job: JobForAnalysis, profileText: string): RoleEvidenceScore | null {
  if (!profileText.trim() || !job.requirements.length) return null;
  const preview = buildKeywordPreview({
    jobId: job.id, jobText: job.description, profileText, requirements: job.requirements, mode: "preview",
  }, "local-evidence-score");
  return scoreEvidenceCount(preview.strengths.length, job.requirements.length);
}
