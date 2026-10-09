export type EvidenceBriefItem = {
  id: string;
  kind: "candidate" | "github";
  title: string;
  description: string;
  contribution: string | null;
  url: string | null;
  matchedTerms: string[];
};

export type EvidenceBriefRequest = {
  profileId: string;
  roleText: string;
  items: EvidenceBriefItem[];
};

export type EvidenceBriefResult = {
  id: string;
  profileId: string;
  status: "success";
  model: string;
  overallSummary: string;
  items: { itemId: string; summary: string; relevance: string; evidenceQuote: string }[];
  limitations: string[];
};

export type EvidenceBriefError = { id: string; status: "error"; code: string; message: string };
