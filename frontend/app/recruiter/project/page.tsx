import type { Metadata } from "next";
import RecruiterWorkspace from "../../../components/RecruiterWorkspace";

export const metadata: Metadata = {
  title: "Candidate review · ZEIL prototype",
  description: "Review candidate evidence and a local shortlist for an example recruitment project.",
};

export default function RecruiterProjectPage() {
  return <RecruiterWorkspace />;
}
