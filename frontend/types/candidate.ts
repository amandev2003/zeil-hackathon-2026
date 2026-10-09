export type ProfileDraft = {
  name: string;
  headline: string;
  summary: string;
  experience: string;
  suggestedSkills: string[];
};

export type CandidateProfile = Omit<ProfileDraft, "suggestedSkills"> & {
  id: string;
  confirmedSkills: string[];
  selectedRepoIds: number[];
  workExamples: WorkExample[];
};

export type WorkExample = {
  id: string;
  title: string;
  contribution: string;
  description: string;
  sourceUrl: string | null;
  attachment?: { name: string; type: string; size: number } | null;
  selected: boolean;
};

export type CvImportResult = {
  id: string;
  profileId: string;
  status: "success";
  mode: "basic" | "ai";
  draft: ProfileDraft;
  githubProfileUrl: string | null;
  warnings: string[];
};

export type ApiError = { id: string; status: "error"; code: string; message: string };

export type GitHubRepository = {
  id: number;
  name: string;
  description: string | null;
  url: string;
  fork: boolean;
  archived: boolean;
  pushedAt: string | null;
  stars: number;
  primaryLanguage: string | null;
  topics: string[];
  detailsStatus: "skipped" | "success" | "partial";
  languages: Record<string, number>;
  readme: string | null;
  projectFiles: string[];
  recentCommits: { sha: string; message: string; date: string | null; url: string }[];
  contributors: { login: string; contributions: number; url: string }[];
  errors: string[];
};

export type GitHubImportResult = {
  id: string;
  profileId: string;
  status: "success";
  profile: { username: string; name: string | null; bio: string | null; url: string; avatarUrl: string; publicRepos: number };
  repositories: GitHubRepository[];
  coverage: { discovered: number; detailed: number; detailLimit: number };
  warnings: string[];
};
