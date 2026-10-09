import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Why this job? · ZEIL prototype",
  description: "An exploratory candidate-facing job explanation prototype for the ZEIL AI Hackathon.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-NZ"><body>{children}</body></html>;
}
