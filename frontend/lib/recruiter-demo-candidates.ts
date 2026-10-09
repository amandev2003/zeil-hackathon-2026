import type { RankingCandidate } from "../types/recruiter-ranking";

export type RecruiterCandidate = RankingCandidate & {
  name: string;
  kind: "profile" | "demo";
};

export const demoCandidates: RecruiterCandidate[] = [
  {
    id: "demo-maya",
    kind: "demo",
    name: "Maya Patel",
    headline: "Applied ML engineer · fictional demo candidate",
    summary: "Builds Python ML services and evaluates model performance. Interested in applying those methods to document workflows.",
    experience: "Built a Python image-classification API. Added model evaluation reports and deployed a containerized inference service to AWS.",
    skills: ["Python", "PyTorch", "Docker", "AWS", "Model evaluation"],
    projects: [
      { name: "Vision QA Toolkit", description: "Fictional project: Python and PyTorch service with evaluation reports and error analysis." },
      { name: "Inference Service", description: "Fictional project: Dockerized inference API deployed to AWS." },
    ],
  },
  {
    id: "demo-jordan",
    kind: "demo",
    name: "Jordan Lee",
    headline: "AI product developer · fictional demo candidate",
    summary: "Creates document search prototypes and tests whether answers cite useful source passages.",
    experience: "Built a document question-answering prototype using Python, LangChain, FAISS, and Streamlit. Ran manual answer-quality checks with test questions. No deployment work is described.",
    skills: ["Python", "LangChain", "FAISS", "Streamlit", "RAG"],
    projects: [
      { name: "Document Q&A Lab", description: "Fictional project: Streamlit interface with FAISS retrieval and cited document passages." },
      { name: "Answer Check Notebook", description: "Fictional project: evaluation set for checking whether retrieved passages support generated answers." },
    ],
  },
];
