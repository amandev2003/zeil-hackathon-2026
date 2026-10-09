export type RankingCandidate = {
  id: string;
  headline: string;
  summary: string;
  experience: string;
  skills: string[];
  projects: { name: string; description: string }[];
};

export type RankingRequest = { roleText: string; candidates: RankingCandidate[] };

export type CandidateRating = {
  candidateId: string;
  rating: number;
  reason: string;
  evidence: string[];
  unknowns: string[];
};

export type RankingResult = {
  id: string;
  status: "success";
  model: string;
  ratings: CandidateRating[];
  limitations: string[];
};

export type RankingError = { id: string; status: "error"; code: string; message: string };
