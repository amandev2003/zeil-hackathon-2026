import RecruiterHome from "../../components/RecruiterHome";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recruiter home · ZEIL prototype",
  description: "A recruiter home with a recruitment project and shortlist workflow.",
};

export default function RecruiterPage() {
  return <RecruiterHome />;
}
