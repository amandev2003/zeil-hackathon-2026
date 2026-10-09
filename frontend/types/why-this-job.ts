export type JobRequirement = {
  quote: string;
  terms: string[];
};

export type JobForAnalysis = {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: JobRequirement[];
};

export type WhyThisJobRequest = {
  profileId?: string;
  jobId: string;
  jobText: string;
  profileText: string;
  requirements: JobRequirement[];
  mode: "preview" | "ai";
};

export type WhyThisJobResult = {
  id: string;
  profileId?: string;
  jobId: string;
  status: "success";
  mode: "preview" | "ai";
  summary: string;
  strengths: { jobQuote: string; profileQuote: string; explanation: string }[];
  unverified: { jobQuote: string; explanation: string }[];
  nextStep: string;
  limitations: string[];
};

export type WhyThisJobError = {
  id: string;
  status: "error";
  code: string;
  message: string;
};
