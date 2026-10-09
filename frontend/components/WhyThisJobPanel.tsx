"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { recommendProjects } from "../lib/project-recommendations";
import { scoreRoleEvidence } from "../lib/role-evidence-score";
import WorkAttachmentLink from "./WorkAttachmentLink";
import type { GitHubRepository, WorkExample } from "../types/candidate";
import type { JobForAnalysis, WhyThisJobError, WhyThisJobRequest, WhyThisJobResult } from "../types/why-this-job";

const initialProfile = [
  "I built a React and TypeScript dashboard for a student project.",
  "I used Python and SQL to clean and explore application data.",
  "I collaborated with designers and presented project updates to the team.",
  "I live in Auckland and have worked with a hybrid team.",
].join("\n");

type Props = { job: JobForAnalysis; profileId?: string; initialProfileText?: string; githubRepositories?: GitHubRepository[]; selectedRepoIds?: number[]; workExamples?: WorkExample[]; onClose: () => void };

export default function WhyThisJobPanel({ job, profileId, initialProfileText, githubRepositories = [], selectedRepoIds = [], workExamples = [], onClose }: Props) {
  const [profileText, setProfileText] = useState(initialProfileText || initialProfile);
  const [result, setResult] = useState<WhyThisJobResult | null>(null);
  const [error, setError] = useState("");
  const [loadingMode, setLoadingMode] = useState<"preview" | "ai" | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLElement>(null);
  const recommendedProjects = useMemo(() => recommendProjects(job, githubRepositories, 4, selectedRepoIds), [job, githubRepositories, selectedRepoIds]);
  const selectedWorkExamples = useMemo(() => workExamples.filter((example) => example.selected).map((example) => {
    const text = ` ${[example.title, example.description, example.contribution].join(" ").toLowerCase().replace(/[^a-z0-9+#]+/g, " ").trim()} `;
    const matches = Array.from(new Set(job.requirements.flatMap((requirement) => requirement.terms).filter((term) => term.trim().length > 2 && text.includes(` ${term.toLowerCase().replace(/[^a-z0-9+#]+/g, " ").trim()} `))));
    return { ...example, matches };
  }).sort((a, b) => b.matches.length - a.matches.length).slice(0, 4), [workExamples, job.requirements]);
  const resultScore = result ? scoreRoleEvidence(job, profileText) : null;

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const focusable = Array.from(dialog.current?.querySelectorAll<HTMLElement>("button:not([disabled]), textarea:not([disabled])") ?? []);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", onKeyDown); previousFocus?.focus({ preventScroll: true }); };
  }, [onClose]);

  async function analyse(mode: WhyThisJobRequest["mode"]) {
    setResult(null);
    setError("");
    setLoadingMode(mode);
    try {
      const request: WhyThisJobRequest = {
        profileId,
        jobId: job.id,
        jobText: job.description,
        profileText: profileText.trim(),
        requirements: job.requirements,
        mode,
      };
      const response = await fetch("/api/why-this-job", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
        signal: AbortSignal.timeout(20000),
      });
      const data: WhyThisJobResult | WhyThisJobError = await response.json();
      if (!response.ok || data.status === "error") {
        setError(data.status === "error" ? data.message : "The comparison could not be completed. Please try again.");
        return;
      }
      setResult(data);
    } catch (cause) {
      setError(cause instanceof Error && (cause.name === "TimeoutError" || cause.name === "AbortError")
        ? "The comparison took too long. Please try again."
        : "The comparison could not be completed. Please try again.");
    } finally {
      setLoadingMode(null);
    }
  }

  return (
    <div className="explain-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <aside ref={dialog} className="explain-panel" role="dialog" aria-modal="true" aria-labelledby="explain-title">
        <div className="explain-header">
          <div><span className="feature-kicker"><span className="feature-spark">✦</span> CANDIDATE INSIGHT · PROTOTYPE</span><h2 id="explain-title">Why this job?</h2><p>{job.title} <span>at</span> {job.company}</p></div>
          <button ref={closeButton} className="explain-close" onClick={onClose} aria-label="Close Why this job panel">×</button>
        </div>
        <div className="explain-scroll">
          <section className="explain-section"><div className="explain-section-heading"><span className="section-number">01</span><h3>The role</h3><span className="role-location">{job.location}</span></div><p className="job-description">{job.description}</p></section>
          <section className="explain-section project-recommendations" aria-labelledby="project-recommendations-title">
            <div className="explain-section-heading"><span className="section-number">02</span><h3 id="project-recommendations-title">Your selected work examples</h3></div>
            <p className="profile-help">Up to four examples from your profile, ordered by visible wording overlap with this role. Review relevance yourself; term overlap does not establish suitability.</p>
            {selectedWorkExamples.length ? <div className="project-recommendation-list">{selectedWorkExamples.map((example) => <article className="project-recommendation-card" key={example.id}><div className="project-recommendation-top"><div><h4>{example.title}</h4><span>Candidate-provided example</span></div>{example.sourceUrl && <a href={example.sourceUrl} target="_blank" rel="noreferrer">View supplied link ↗</a>}</div><p className="project-description">{example.description}</p><p className="project-metadata">Your contribution: {example.contribution}</p>{profileId && example.attachment && <WorkAttachmentLink profileId={profileId} example={example} />}<p className="project-metadata">{example.matches.length ? `Shared role terms: ${example.matches.join(", ")}` : "No obvious wording overlap with this role."}</p></article>)}</div> : <p className="project-empty">Add and select work examples in your profile to show experience from any field.</p>}
            <h4>Public GitHub suggestions</h4>
            <p className="profile-help">Automatically shortlisted from the linked account using terms in this job description. Review each project before claiming it as your work; GitHub account ownership and individual contribution are unverified.</p>
            {githubRepositories.length === 0 ? <p className="project-empty">Connect a public GitHub profile while creating or editing your profile to see project suggestions for this job.</p>
              : recommendedProjects.length === 0 ? <p className="project-empty">No clear term overlap was found in the available public project information. This does not mean you lack relevant projects.</p>
                : <div className="project-recommendation-list">{recommendedProjects.map(({ repository, matches, readmeExcerpt }, index) => {
                  const languages = Object.keys(repository.languages).sort((a, b) => repository.languages[b] - repository.languages[a]).slice(0, 4);
                  if (languages.length === 0 && repository.primaryLanguage) languages.push(repository.primaryLanguage);
                  return <article className="project-recommendation-card" key={repository.id}>
                    <div className="project-recommendation-top"><span className="project-rank">{index + 1}</span><div><h4>{repository.name}</h4><span>{selectedRepoIds.includes(repository.id) ? "Selected for your profile" : "Not selected for your profile"}</span></div><a href={repository.url} target="_blank" rel="noreferrer">View source ↗</a></div>
                    <p className="project-description">{repository.description || "No project description was provided on GitHub."}</p>
                    <div className="project-match-list" aria-label="Terms shared with the role">{matches.map((match) => <span key={`${repository.id}-${match.term}`}>{match.term} <small>in {match.source}</small></span>)}</div>
                    {readmeExcerpt && <p className="project-readme"><strong>README excerpt:</strong> “{readmeExcerpt}”</p>}
                    <p className="project-metadata">{languages.length ? `Languages: ${languages.join(", ")}` : "Languages unavailable"}{repository.pushedAt ? ` · Last public push: ${repository.pushedAt.slice(0, 10)}` : ""}{repository.detailsStatus === "skipped" ? " · Basic metadata only" : repository.detailsStatus === "partial" ? " · Some GitHub details unavailable" : ""}</p>
                  </article>;
                })}</div>}
            <p className="result-limit">This is a transparent keyword shortlist of up to four public repositories, not an AI judgement or verified measure of skill.</p>
          </section>
          <section className="explain-section"><div className="explain-section-heading"><span className="section-number">03</span><h3>Your evidence</h3></div><label className="profile-label" htmlFor="candidate-profile">{initialProfileText ? "Your profile and project evidence" : "Demo candidate profile"}</label><textarea id="candidate-profile" value={profileText} maxLength={3000} onChange={(event) => { setProfileText(event.target.value); setResult(null); setError(""); }} spellCheck="false" /><div className="profile-hint"><span>Write actual examples rather than a list of skills.</span><span>{profileText.length}/3000</span></div></section>
          <div className="analysis-actions"><button className="analysis-primary" disabled={!!loadingMode || profileText.trim().length < 20} onClick={() => analyse("preview")}>{loadingMode === "preview" ? "Comparing…" : "Try sample comparison"}</button><button className="analysis-secondary" disabled={!!loadingMode || profileText.trim().length < 20} onClick={() => analyse("ai")}>{loadingMode === "ai" ? "Analysing…" : "Analyse with AI"}</button></div>
          <p className="analysis-disclosure">Sample comparison checks wording only. AI analysis sends the entered role and profile text to OpenAI when configured.</p>
          {error && <div className="analysis-error" role="alert"><strong>Could not analyse this role</strong><p>{error}</p></div>}
          {result && <section className="explain-results" aria-live="polite"><div className="result-header"><div><span className="feature-kicker">04 · YOUR VIEW</span><h3>What the evidence says</h3></div><span className={`result-mode ${result.mode}`}>{result.mode === "preview" ? "Keyword preview" : "AI analysis"}</span></div>
            {resultScore && <div className="result-score"><strong>{resultScore.value.toFixed(1)}<small>/10</small></strong><span><b>Profile evidence score</b><small>{resultScore.evidenced} of {resultScore.total} listed requirements match the same keyword check used on the job card. AI interpretation adds context but does not change this score. It is not a judgment of your ability.</small></span></div>}
            <p className="result-summary">{result.summary}</p>
            <div className="evidence-group"><h4><span className="evidence-dot supported"/> {result.mode === "preview" ? "Relevant wording in profile" : "AI-identified passages to review"} <span>{result.strengths.length}</span></h4>{result.mode === "ai" && <p className="result-limit">These are exact excerpts, but they may only partly address a requirement. Read each explanation before treating it as evidence.</p>}{result.strengths.length ? result.strengths.map((item, index) => { const source = githubRepositories.find((repo) => item.profileQuote.includes(repo.name)); const workSource = selectedWorkExamples.find((example) => example.sourceUrl && item.profileQuote.includes(example.title)); return <div className="evidence-card" key={`${item.jobQuote}-${index}`}><p className="evidence-requirement">“{item.jobQuote}”</p><p className="evidence-source">Your profile: “{item.profileQuote}”</p>{source && <a className="evidence-link" href={source.url} target="_blank" rel="noreferrer">View public project source ↗</a>}{workSource?.sourceUrl && <a className="evidence-link" href={workSource.sourceUrl} target="_blank" rel="noreferrer">View candidate-supplied link ↗</a>}<p className="evidence-explanation">{item.explanation}</p></div>; }) : <p className="evidence-empty">No related profile wording was found for the listed requirements.</p>}</div>
            <div className="evidence-group"><h4><span className="evidence-dot unverified"/> {result.mode === "ai" ? "No related passage found" : "Not evidenced yet"} <span>{result.unverified.length}</span></h4>{result.unverified.length ? result.unverified.map((item, index) => <div className="evidence-card" key={`${item.jobQuote}-${index}`}><p className="evidence-requirement">“{item.jobQuote}”</p><p className="evidence-explanation">{item.explanation}</p></div>) : <p className="evidence-empty">{result.mode === "ai" ? "The AI found a passage to review for each listed requirement; that does not confirm a full match." : "No evidence gaps found among the listed requirements."}</p>}</div>
            <div className="next-step"><span className="next-step-icon">↗</span><div><h4>One next step</h4><p>{result.nextStep}</p></div></div><p className="result-limit">{result.limitations.join(" ")} {githubRepositories.length > 0 ? "The supplied GitHub account's ownership is unverified." : ""}</p></section>}
        </div>
      </aside>
    </div>
  );
}
