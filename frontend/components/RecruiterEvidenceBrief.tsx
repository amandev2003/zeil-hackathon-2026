"use client";

import { useMemo, useState } from "react";
import { recommendProjectsForRoleText } from "../lib/project-recommendations";
import type { GitHubImportResult, WorkExample } from "../types/candidate";
import type { EvidenceBriefError, EvidenceBriefItem, EvidenceBriefRequest, EvidenceBriefResult } from "../types/evidence-brief";

const sampleRole = "We need a developer who can build web applications with React and TypeScript, work with APIs, and explain technical decisions clearly. Experience with Python or data tools is useful.";

type Props = { profileId: string; github: GitHubImportResult | null; selectedRepoIds: number[]; workExamples: WorkExample[]; initialRoleText?: string };

export default function RecruiterEvidenceBrief({ profileId, github, selectedRepoIds, workExamples, initialRoleText = sampleRole }: Props) {
  const [roleText, setRoleText] = useState(initialRoleText);
  const [result, setResult] = useState<EvidenceBriefResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const items = useMemo(() => {
    const selected = workExamples.filter((example) => example.selected).map((example): EvidenceBriefItem => ({
      id: `work:${example.id}`, kind: "candidate", title: example.title, description: example.description,
      contribution: example.contribution, url: example.sourceUrl, matchedTerms: [],
    }));
    const remaining = Math.max(0, 4 - selected.length);
    const repositories = github ? recommendProjectsForRoleText(roleText, github.repositories, remaining, selectedRepoIds) : [];
    return [...selected, ...repositories.map(({ repository, matches, readmeExcerpt }): EvidenceBriefItem => ({
      id: `github:${repository.id}`, kind: "github", title: repository.name,
      description: [repository.description, readmeExcerpt].filter(Boolean).join(" · ").slice(0, 650) || "Public repository with limited descriptive metadata.",
      contribution: null, url: repository.url, matchedTerms: matches.map((match) => match.term),
    }))].slice(0, 4);
  }, [workExamples, github, roleText, selectedRepoIds]);

  async function generateBrief() {
    setLoading(true); setResult(null); setError("");
    const request: EvidenceBriefRequest = { profileId, roleText: roleText.trim(), items };
    try {
      const response = await fetch("/api/recruiter/evidence-brief", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(request), signal: AbortSignal.timeout(40000),
      });
      const data = await response.json() as EvidenceBriefResult | EvidenceBriefError;
      if (!response.ok || data.status === "error") { setError(data.status === "error" ? data.message : "The brief could not be generated."); return; }
      setResult(data);
    } catch (cause) {
      setError(cause instanceof Error && (cause.name === "TimeoutError" || cause.name === "AbortError") ? "The brief took too long. Try again." : "The brief could not be generated. Try again.");
    } finally { setLoading(false); }
  }

  return <section className="profile-block recruiter-brief" aria-labelledby="recruiter-brief-title">
    <div className="explain-section-heading"><span className="section-number">✦</span><h3 id="recruiter-brief-title">Work evidence for this role</h3></div>
    <p className="profile-help">Candidate-selected examples come first, then public GitHub suggestions where available. Up to four items are included in the Gemini brief. This preview starts with an example role.</p>
    <label className="profile-label" htmlFor="recruiter-role">Role description</label>
    <textarea id="recruiter-role" className="recruiter-role-input" value={roleText} maxLength={4000} onChange={(event) => { setRoleText(event.target.value); setResult(null); setError(""); }} />
    <div className="recruiter-brief-count">{items.length} evidence item{items.length === 1 ? "" : "s"} for this brief</div>
    {items.length ? <div className="recruiter-shortlist">{items.map((item, index) => <div className="recruiter-shortlist-row" key={item.id}><span className="project-rank">{index + 1}</span><div>{item.url ? <a href={item.url} target="_blank" rel="noreferrer">{item.title} ↗</a> : <strong>{item.title}</strong>}<small>{item.kind === "candidate" ? "Candidate-reported work example" : "Public GitHub metadata; ownership unverified"}{item.matchedTerms.length ? ` · Shared role terms: ${item.matchedTerms.join(", ")}` : ""}</small></div></div>)}</div> : <p className="project-empty">No examples are selected and no public GitHub projects overlap with this role.</p>}
    <div className="profile-actions"><button className="analysis-primary" disabled={loading || roleText.trim().length < 40 || items.length === 0} onClick={() => void generateBrief()}>{loading ? "Writing brief…" : "Generate work brief with Gemini"}</button></div>
    <p className="analysis-disclosure">This sends the role and the displayed candidate-provided work text or public repository metadata to Gemini. The brief describes supplied evidence; it does not verify claims or make a hiring decision.</p>
    {error && <div className="analysis-error" role="alert"><strong>Could not generate brief</strong><p>{error}</p></div>}
    {result && <div className="recruiter-brief-result" aria-live="polite"><span className="feature-kicker">WORK BRIEF · GEMINI</span><p className="recruiter-brief-overview">{result.overallSummary}</p><div className="recruiter-brief-cards">{result.items.map((entry, index) => { const item = items.find((source) => source.id === entry.itemId); if (!item) return null; return <article className="recruiter-brief-card" key={entry.itemId}><div className="recruiter-brief-card-top"><span className="project-rank">{index + 1}</span>{item.url ? <a href={item.url} target="_blank" rel="noreferrer">{item.title} ↗</a> : <strong>{item.title}</strong>}</div><p>{entry.summary}</p><p className="recruiter-relevance"><strong>Why it relates:</strong> {entry.relevance}</p><blockquote>“{entry.evidenceQuote}”</blockquote><small>{item.kind === "candidate" ? "Candidate-reported description; not independently verified." : "Based on public repository metadata; individual authorship unverified."}</small></article>; })}</div><p className="result-limit">{result.limitations.join(" ")}</p></div>}
  </section>;
}
