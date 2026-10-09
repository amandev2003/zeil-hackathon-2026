"use client";

import { useEffect, useMemo, useState } from "react";
import RecruiterEvidenceBrief from "./RecruiterEvidenceBrief";
import ShortlistDraft from "./ShortlistDraft";
import WorkAttachmentLink from "./WorkAttachmentLink";
import { loadRecruiterSnapshot, type RecruiterSnapshot } from "../lib/recruiter-session";
import { demoCandidates, type RecruiterCandidate } from "../lib/recruiter-demo-candidates";
import type { RankingError, RankingResult } from "../types/recruiter-ranking";
import styles from "./RecruiterWorkspace.module.css";

const sampleRole = "Junior Applied AI Engineer: build Python applications for document workflows, use retrieval-augmented generation (RAG), LangChain and FAISS, create Streamlit prototypes, evaluate answer quality, and deploy services with Docker and AWS.";
function initials(name: string) { return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "?"; }
function liveCandidate(snapshot: RecruiterSnapshot): RecruiterCandidate {
  const { profile, github } = snapshot;
  return { id: profile.id, kind: "profile", name: profile.name, headline: profile.headline || "Candidate profile",
    summary: profile.summary || "No summary supplied.", experience: profile.experience || "No experience supplied.",
    skills: profile.confirmedSkills,
    projects: [...profile.workExamples.filter((example) => example.selected).map((example) => ({
      name: example.title,
      description: `Candidate-reported contribution: ${example.contribution}. Candidate description: ${example.description}${example.sourceUrl ? `. Public link supplied: ${example.sourceUrl}` : ". No public link supplied."}`.slice(0, 450),
    })), ...(github ? github.repositories.filter((repo) => profile.selectedRepoIds.includes(repo.id)).slice(0, 4).map((repo) => ({
      name: repo.name,
      description: [repo.description, repo.readme?.slice(0, 180), repo.primaryLanguage].filter(Boolean).join(" · ").slice(0, 450) || "Public repository selected by candidate; no descriptive metadata supplied.",
    })) : [])].slice(0, 4),
  };
}

export default function RecruiterWorkspace() {
  const [snapshot, setSnapshot] = useState<RecruiterSnapshot | null>(null);
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<"review" | "pipeline">("review");
  const [draftCandidateId, setDraftCandidateId] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [shortlistedIds, setShortlistedIds] = useState<string[]>([]);
  const [notesById, setNotesById] = useState<Record<string, string[]>>({});
  const [draftNote, setDraftNote] = useState("");
  const [query, setQuery] = useState("");
  const [roleText, setRoleText] = useState(sampleRole);
  const [ranking, setRanking] = useState<RankingResult | null>(null);
  const [rankingError, setRankingError] = useState("");
  const [rankingBusy, setRankingBusy] = useState(false);
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("view") === "pipeline") setView("pipeline");
    const saved = loadRecruiterSnapshot();
    setSnapshot(saved);
    if (saved) {
      setSelectedId(saved.profile.id);
      try {
        const raw = sessionStorage.getItem(`zeil-recruiter-review-${saved.profile.id}`);
        if (raw) {
          const parsed: unknown = JSON.parse(raw);
          if (parsed && typeof parsed === "object") {
            const data = parsed as { shortlistedIds?: unknown; notesById?: unknown };
            if (Array.isArray(data.shortlistedIds)) setShortlistedIds(data.shortlistedIds.filter((id): id is string => typeof id === "string"));
            if (data.notesById && typeof data.notesById === "object") setNotesById(data.notesById as Record<string, string[]>);
          }
        }
      } catch { /* Session state is optional. */ }
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready || !snapshot) return;
    try { sessionStorage.setItem(`zeil-recruiter-review-${snapshot.profile.id}`, JSON.stringify({ shortlistedIds, notesById })); }
    catch { /* The visible review remains usable. */ }
  }, [ready, snapshot, shortlistedIds, notesById]);
  const candidates = useMemo(() => snapshot ? [liveCandidate(snapshot), ...demoCandidates] : [], [snapshot]);
  const ratingById = useMemo(() => new Map(ranking?.ratings.map((item) => [item.candidateId, item]) ?? []), [ranking]);
  const ordered = useMemo(() => [...candidates].sort((a, b) => (ratingById.get(b.id)?.rating ?? -1) - (ratingById.get(a.id)?.rating ?? -1)), [candidates, ratingById]);
  const selected = candidates.find((item) => item.id === selectedId) ?? candidates[0];
  const selectedRating = selected ? ratingById.get(selected.id) : undefined;
  const shortlisted = selected ? shortlistedIds.includes(selected.id) : false;
  const selectedProjects = snapshot ? snapshot.github?.repositories.filter((repo) => snapshot.profile.selectedRepoIds.includes(repo.id)) ?? [] : [];
  const selectedExamples = snapshot?.profile.workExamples.filter((example) => example.selected) ?? [];
  const notes = selected ? notesById[selected.id] ?? [] : [];
  function choose(id: string) { setSelectedId(id); setDraftNote(""); setDraftCandidateId(""); }
  function openShortlisted(id: string) { setSelectedId(id); setDraftNote(""); setDraftCandidateId(id); setView("review"); }
  function toggleShortlist() {
    if (!selected) return;
    setShortlistedIds((ids) => ids.includes(selected.id) ? ids.filter((id) => id !== selected.id) : [...ids, selected.id]);
  }
  function addNote() {
    if (!selected || !draftNote.trim()) return;
    setNotesById((all) => ({ ...all, [selected.id]: [...(all[selected.id] ?? []), draftNote.trim()].slice(-20) }));
    setDraftNote("");
  }
  async function rateCandidates() {
    if (!snapshot || rankingBusy) return;
    setRankingBusy(true); setRankingError(""); setRanking(null);
    try {
      const response = await fetch("/api/recruiter/rank", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roleText, candidates: candidates.map(({ id, headline, summary, experience, skills, projects }) => ({ id, headline, summary, experience, skills, projects })) }),
        signal: AbortSignal.timeout(70000),
      });
      const result: RankingResult | RankingError = await response.json();
      if (!response.ok || result.status !== "success") throw new Error(result.status === "error" ? result.message : "Gemini could not rate the candidates.");
      setRanking(result);
    } catch (cause) { setRankingError(cause instanceof Error && (cause.name === "TimeoutError" || cause.name === "AbortError") ? "The request did not finish within 70 seconds. Please retry." : cause instanceof Error ? cause.message : "Could not complete the Gemini ranking."); }
    finally { setRankingBusy(false); }
  }
  return <main className={styles.shell}>
    <aside className={styles.rail} aria-label="Recruiter navigation">
      <a className={styles.brand} href="/recruiter" aria-label="ZEIL recruiter home">ZEIL</a>
      <span className={styles.railLabel}>TALENT</span>
      <a className={styles.railButton} href="/recruiter"><span>⌂</span>Home</a>
      <button className={`${styles.railButton} ${view === "review" ? styles.railActive : ""}`} onClick={() => setView("review")}><span>⌕</span>Review</button>
      <button className={`${styles.railButton} ${view === "pipeline" ? styles.railActive : ""}`} onClick={() => setView("pipeline")}><span>▤</span>Shortlist</button>
      <a className={styles.railButton} href="/"><span>↩</span>Candidate</a><span className={styles.railFoot}>Prototype</span>
    </aside>
    <div className={styles.main}>
      <header className={styles.topbar}><div><p className={styles.breadcrumb}>RECRUITER WORKSPACE <span>/</span> {view === "review" ? "Candidate review" : "Pipeline"}</p><h1>{view === "review" ? "Review candidate evidence" : "Your shortlist"}</h1><p className={styles.subhead}>Junior Applied AI Engineer <span>·</span> Auckland <span>·</span> Example role</p></div><div className={styles.topActions}><span className={styles.demoPill}>1 profile + 2 fictional examples</span><a href="/" className={styles.topLink}>Candidate view ↗</a></div></header>
      {!ready ? <div className={styles.loading}>Loading candidate workspace…</div>
        : !snapshot || !selected ? <section className={styles.empty}><span className={styles.emptyIcon}>⌕</span><h2>No candidate profile in this tab</h2><p>Create or confirm a candidate profile first. The other two profiles are fictional examples.</p><a href="/" className={styles.primaryLink}>Go to candidate onboarding →</a></section>
          : view === "pipeline" ? <section className={styles.pipeline}><div className={styles.pipelineHeading}><div><span className={styles.kicker}>PIPELINE</span><h2>Shortlisted <span>{shortlistedIds.length}</span></h2><p>Local demo state. No recruiter account or outreach is connected.</p></div><button onClick={() => setView("review")} className={styles.secondaryButton}>Back to review</button></div>{shortlistedIds.length ? candidates.filter((item) => shortlistedIds.includes(item.id)).map((item) => <article className={styles.pipelineCard} key={item.id}><span className={styles.avatarSmall}>{initials(item.name)}</span><div><strong>{item.name}</strong><p>{item.headline}</p><small>{item.kind === "demo" ? "Fictional demo candidate" : "Current confirmed profile"}</small></div><button onClick={() => openShortlisted(item.id)} className={styles.secondaryButton}>Open & draft reply →</button></article>) : <div className={styles.pipelineEmpty}><span>♡</span><h3>No one shortlisted yet</h3><p>Review supplied evidence, then add candidates to this local pipeline.</p><button onClick={() => setView("review")} className={styles.primaryButton}>Review candidates</button></div>}</section>
            : <div className={styles.reviewLayout}>
              <section className={styles.listPane} aria-labelledby="review-list-title">
                <div className={styles.listIntro}><span className={styles.kicker}>ROLE REVIEW</span><h2 id="review-list-title">Candidates</h2><p>One confirmed profile and two fictional examples. Gemini rates supplied evidence against this role.</p></div>
                <div className={styles.stats}><div><strong>3</strong><span>Profiles</span></div><div><strong>{shortlistedIds.length}</strong><span>Shortlisted</span></div></div>
                <label className={styles.roleLabel} htmlFor="ranking-role">Role requirements</label>
                <textarea id="ranking-role" className={styles.roleInput} value={roleText} maxLength={3000} onChange={(event) => { setRoleText(event.target.value); setRanking(null); }} />
                <p className={styles.listDisclaimer}>Rating sends the role and supplied professional profile and up to four selected work examples or projects per candidate to Gemini. Names and CV files are omitted.</p>
                <button className={styles.rankButton} onClick={rateCandidates} disabled={rankingBusy || roleText.trim().length < 40}>{rankingBusy ? "Gemini is rating (up to a minute)…" : ranking ? "Refresh Gemini ranking" : "Rate & rank with Gemini"}</button>
                {rankingError && <p className={styles.rankError} role="alert">{rankingError}</p>}
                {ranking && <p className={styles.rankInfo}>Sorted by Gemini rating · /10 · {ranking.model}</p>}
                <label className={styles.search}><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search candidates" aria-label="Search candidates" /></label>
                {ordered.filter((item) => `${item.name} ${item.headline} ${item.skills.join(" ")}`.toLowerCase().includes(query.trim().toLowerCase())).map((item, index) => {
                  const rating = ratingById.get(item.id);
                  return <button key={item.id} type="button" className={`${styles.candidateCard} ${selected.id === item.id ? styles.activeCandidate : ""}`} onClick={() => choose(item.id)} aria-pressed={selected.id === item.id}>
                    <div className={styles.candidateTop}><span className={styles.avatarSmall}>{initials(item.name)}</span><div><h3>{item.name}</h3><p>{item.headline}</p></div><span className={styles.ratingPill}>{rating ? `${rating.rating.toFixed(1)}/10` : "Not rated"}</span></div>
                    <p className={styles.candidateKind}>{item.kind === "demo" ? "Fictional demo candidate" : "Current confirmed profile"}{rating ? ` · Rank ${index + 1}` : ""}</p>
                    <p className={styles.candidateSummary}>{rating?.reason ?? item.summary}</p><div className={styles.tagRow}>{item.skills.slice(0, 4).map((skill) => <span key={skill}>{skill}</span>)}</div><div className={styles.candidateFoot}><span>{item.projects.length} evidence item{item.projects.length === 1 ? "" : "s"}</span><span>View evidence →</span></div>
                  </button>;
                })}
                <p className={styles.listDisclaimer}>Gemini ratings are relative prototype judgments from supplied text, not calibrated probabilities or hiring decisions. Missing evidence is unknown.</p>
              </section>
              <section className={styles.detailPane} aria-label={`${selected.name} candidate details`}>
                <div className={styles.hero}><div className={styles.heroBand}><span>PROFILE EVIDENCE</span><span>{selected.kind === "demo" ? "Fictional demo" : "Candidate-provided"}</span></div><div className={styles.heroBody}><span className={styles.avatarLarge}>{initials(selected.name)}</span><div className={styles.heroTitle}><div><span className={styles.kicker}>{selected.kind === "demo" ? "FICTIONAL DEMO PROFILE" : "CURRENT CONFIRMED PROFILE"}</span><h2>{selected.name}</h2><p>{selected.headline}</p></div><button className={shortlisted ? styles.shortlistedButton : styles.primaryButton} onClick={toggleShortlist}>{shortlisted ? "✓ Shortlisted" : "+ Add to shortlist"}</button></div><p className={styles.heroSummary}>{selected.summary}</p><div className={styles.heroMeta}><span>{selected.skills.length} listed skills</span><span>{selected.projects.length} evidence item{selected.projects.length === 1 ? "" : "s"}</span><span>{selected.kind === "demo" ? "Fictional data" : snapshot.github ? "Public GitHub linked" : "No GitHub linked"}</span></div></div></div>
                {shortlisted && draftCandidateId === selected.id && <ShortlistDraft key={selected.id} candidateId={selected.id} candidateName={selected.name} headline={selected.headline} roleTitle="Junior Applied AI Engineer" fictional={selected.kind === "demo"} />}
                {selectedRating && <section className={styles.ratingPanel}><span className={styles.kicker}>GEMINI ROLE COMPARISON</span><h3>{selectedRating.rating.toFixed(1)} / 10 <small>prototype rating</small></h3><p>{selectedRating.reason}</p><div className={styles.ratingColumns}><div><strong>Evidence used</strong><ul>{selectedRating.evidence.map((entry, index) => <li key={index}>“{entry}”</li>)}</ul></div><div><strong>Not evidenced in supplied profile</strong><ul>{selectedRating.unknowns.length ? selectedRating.unknowns.map((entry, index) => <li key={index}>{entry}</li>) : <li>No material gap identified from supplied text.</li>}</ul></div></div><p className={styles.sourceCaveat}>Gemini compared supplied text only. Ratings do not verify proficiency, authorship, or hiring suitability.</p></section>}
                <div className={styles.detailGrid}><div className={styles.primaryColumn}>
                  <section className={styles.contentCard}><div className={styles.sectionHead}><span className={styles.kicker}>01 / CANDIDATE CONTEXT</span><h3>Experience and skills</h3></div><p className={styles.preline}>{selected.experience}</p><div className={styles.skillList}>{selected.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></section>
                  {selected.kind === "profile" && <section className={styles.contentCard}><div className={styles.sectionHead}><span className={styles.kicker}>02 / SHOWCASE</span><h3>Candidate-selected work examples</h3></div>{selectedExamples.length ? selectedExamples.map((example) => <div className={styles.demoProject} key={example.id}><strong>{example.title}</strong><p>{example.description}</p><p><b>Candidate-reported contribution:</b> {example.contribution}</p>{example.sourceUrl && <a href={example.sourceUrl} target="_blank" rel="noreferrer" className={styles.inlineLink}>View candidate-supplied link ↗</a>}{example.attachment && <p><WorkAttachmentLink profileId={snapshot.profile.id} example={example} /></p>}</div>) : <p className={styles.muted}>No work examples selected.</p>}<p className={styles.sourceCaveat}>Descriptions, contributions, and files are candidate-provided. Attachments stay in this browser; neither authorship nor outcomes are verified.</p></section>}
                  {selected.kind === "demo" ? <section className={styles.contentCard}><div className={styles.sectionHead}><span className={styles.kicker}>02 / DEMO PROJECTS</span><h3>Fictional project summaries</h3></div>{selected.projects.map((project) => <div className={styles.demoProject} key={project.name}><strong>{project.name}</strong><p>{project.description}</p></div>)}<p className={styles.sourceCaveat}>These projects are invented examples. No GitHub links or AI-generated project summaries are implied.</p></section> : <RecruiterEvidenceBrief profileId={snapshot.profile.id} github={snapshot.github} selectedRepoIds={snapshot.profile.selectedRepoIds} workExamples={snapshot.profile.workExamples} initialRoleText={roleText} />}
                </div><aside className={styles.sideColumn}>
                  <section className={styles.contentCard}>
                    <div className={styles.sectionHead}><span className={styles.kicker}>SOURCE LINKS</span><h3>{selected.kind === "demo" ? "Fictional example" : "Candidate-provided sources"}</h3></div>
                    {selected.kind === "demo" ? <p className={styles.muted}>Demo projects have no source links.</p> : <>
                      {selectedExamples.filter((example) => example.sourceUrl).map((example) => <a href={example.sourceUrl!} target="_blank" rel="noreferrer" className={styles.sourceLink} key={example.id}>{example.title}<span>↗</span></a>)}
                      {snapshot.github && <><a href={snapshot.github.profile.url} target="_blank" rel="noreferrer" className={styles.sourceLink}>GitHub profile <span>↗</span></a>{selectedProjects.map((repo) => <a href={repo.url} target="_blank" rel="noreferrer" className={styles.sourceLink} key={repo.id}>{repo.name}<span>↗</span></a>)}</>}
                      {!snapshot.github && !selectedExamples.some((example) => example.sourceUrl) && <p className={styles.muted}>No public source links supplied.</p>}
                      <p className={styles.sourceCaveat}>Links are candidate-supplied. Account ownership, individual contributions, and reported outcomes are unverified.</p>
                    </>}
                  </section>
                  <section className={styles.contentCard}><div className={styles.sectionHead}><span className={styles.kicker}>PRIVATE TO THIS TAB</span><h3>Review notes</h3></div><label className={styles.noteLabel} htmlFor="recruiter-note">Add a note</label><textarea id="recruiter-note" value={draftNote} maxLength={500} onChange={(event) => setDraftNote(event.target.value)} placeholder="What would you ask this candidate?" /><button className={styles.noteButton} onClick={addNote} disabled={!draftNote.trim()}>Save note</button>{notes.length > 0 && <ul className={styles.notes}>{notes.map((note, index) => <li key={`${index}-${note}`}>{note}</li>)}</ul>}<p className={styles.sourceCaveat}>Notes stay in this browser tab. They are not shared with a team or sent to ZEIL.</p></section>
                </aside></div>
              </section>
            </div>}
    </div>
  </main>;
}
