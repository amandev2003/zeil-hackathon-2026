import type { CandidateProfile, GitHubImportResult } from "../types/candidate";

const storageKey = "zeil-prototype-recruiter-snapshot-v1";

export type RecruiterSnapshot = {
  version: 1;
  profile: CandidateProfile;
  github: GitHubImportResult | null;
};

export function saveRecruiterSnapshot(profile: CandidateProfile, github: GitHubImportResult | null): boolean {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify({ version: 1, profile, github } satisfies RecruiterSnapshot));
    return true;
  } catch {
    return false;
  }
}

export function loadRecruiterSnapshot(): RecruiterSnapshot | null {
  try {
    const raw = sessionStorage.getItem(storageKey);
    if (!raw) return null;
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return null;
    const snapshot = value as Partial<RecruiterSnapshot>;
    if (snapshot.version !== 1 || !snapshot.profile || typeof snapshot.profile.id !== "string" || typeof snapshot.profile.name !== "string") return null;
    if (!Array.isArray(snapshot.profile.confirmedSkills) || !Array.isArray(snapshot.profile.selectedRepoIds)) return null;
    const workExamples = Array.isArray(snapshot.profile.workExamples) ? snapshot.profile.workExamples.filter((item) =>
      item && typeof item.id === "string" && typeof item.title === "string" && typeof item.contribution === "string" && typeof item.description === "string" && (item.sourceUrl === null || typeof item.sourceUrl === "string") && typeof item.selected === "boolean" && (!item.attachment || (typeof item.attachment.name === "string" && typeof item.attachment.type === "string" && typeof item.attachment.size === "number"))) : [];
    if (snapshot.github !== null && snapshot.github !== undefined && (!Array.isArray(snapshot.github.repositories) || typeof snapshot.github.profile?.url !== "string")) return null;
    return { version: 1, profile: { ...snapshot.profile, workExamples }, github: snapshot.github ?? null };
  } catch {
    return null;
  }
}
