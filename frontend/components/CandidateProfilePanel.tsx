"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import RecruiterEvidenceBrief from "./RecruiterEvidenceBrief";
import WorkAttachmentLink from "./WorkAttachmentLink";
import { deleteWorkFile, saveWorkFile, validateWorkFile } from "../lib/work-attachments";
import type { ApiError, CandidateProfile, CvImportResult, GitHubImportResult, ProfileDraft, WorkExample } from "../types/candidate";

type Props = {
  standalone?: boolean;
  profile: CandidateProfile | null;
  github: GitHubImportResult | null;
  initialView: "edit" | "recruiter";
  onSave: (profile: CandidateProfile, github: GitHubImportResult | null) => void;
  onClose: () => void;
};

const emptyDraft: ProfileDraft = { name: "", headline: "", summary: "", experience: "", suggestedSkills: [] };

function isError(value: CvImportResult | GitHubImportResult | ApiError): value is ApiError { return value.status === "error"; }

export default function CandidateProfilePanel({ standalone = false, profile, github, initialView, onSave, onClose }: Props) {
  const [view, setView] = useState(initialView);
  const [profileId] = useState(profile?.id ?? crypto.randomUUID());
  const [draft, setDraft] = useState<ProfileDraft>(profile ? { ...profile, suggestedSkills: profile.confirmedSkills } : emptyDraft);
  const [confirmedSkills, setConfirmedSkills] = useState<string[]>(profile?.confirmedSkills ?? []);
  const [workExamples, setWorkExamples] = useState<WorkExample[]>(profile?.workExamples ?? []);
  const [exampleDraft, setExampleDraft] = useState({ title: "", contribution: "", description: "", sourceUrl: "" });
  const [exampleFile, setExampleFile] = useState<File | null>(null);
  const [skillInput, setSkillInput] = useState("");
  const [githubUrl, setGithubUrl] = useState(github?.profile.url ?? "");
  const [githubData, setGithubData] = useState(github);
  const [showGithubInput, setShowGithubInput] = useState(false);
  const [selectedRepoIds, setSelectedRepoIds] = useState<number[]>(profile?.selectedRepoIds ?? []);
  const [repoQuery, setRepoQuery] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvMode, setCvMode] = useState<"basic" | "ai" | null>(null);
  const [busy, setBusy] = useState<"cv" | "github" | "attachment" | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLElement>(null);
  const workFileInput = useRef<HTMLInputElement>(null);
  const observedLanguages = useMemo(() => Array.from(new Set(githubData?.repositories.flatMap((repo) => Object.keys(repo.languages)) ?? [])).sort(), [githubData]);
  const suggestions = useMemo(() => Array.from(new Set([...draft.suggestedSkills, ...observedLanguages, ...confirmedSkills])).sort(), [draft.suggestedSkills, observedLanguages, confirmedSkills]);
  const eligibleRepos = useMemo(() => githubData?.repositories.filter((repo) => !repo.fork && !repo.archived) ?? [], [githubData]);
  const matchingRepos = useMemo(() => eligibleRepos.filter((repo) => `${repo.name} ${repo.description ?? ""} ${repo.primaryLanguage ?? ""}`.toLowerCase().includes(repoQuery.trim().toLowerCase())), [eligibleRepos, repoQuery]);

  useEffect(() => {
    if (standalone) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const focusable = Array.from(dialog.current?.querySelectorAll<HTMLElement>("button:not([disabled]), input:not([disabled]), textarea:not([disabled]), a[href]") ?? []);
      const first = focusable[0]; const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", onKeyDown); previousFocus?.focus({ preventScroll: true }); };
  }, [onClose, standalone]);

  async function importCv(file: File, mode: "basic" | "ai") {
    setBusy("cv"); setError(""); setMessage("");
    try {
      const form = new FormData(); form.set("file", file); form.set("mode", mode); form.set("profileId", profileId);
      const response = await fetch("/api/profile/from-cv", { method: "POST", body: form, signal: AbortSignal.timeout(30000) });
      const data = await response.json() as CvImportResult | ApiError;
      if (!response.ok || isError(data)) { setError(isError(data) ? data.message : "CV import failed."); return; }
      setDraft(data.draft);
      setCvMode(data.mode);
      setConfirmedSkills([]);
      setMessage(data.warnings.join(" "));
      if (data.githubProfileUrl) {
        setGithubUrl(data.githubProfileUrl);
        setShowGithubInput(false);
        if (mode === "basic" || githubData?.profile.url !== data.githubProfileUrl) await importGithub(data.githubProfileUrl, true);
      } else if (mode === "basic") {
        setMessage(`${data.warnings.join(" ")} No GitHub profile link was found; you can add one below if you have one.`);
      }
    } catch { setError("The CV import did not finish. Try again with a smaller text-based file."); }
    finally { setBusy(null); }
  }

  async function importGithub(url = githubUrl, automatic = false) {
    setBusy("github"); setError(""); if (!automatic) setMessage("");
    try {
      const response = await fetch("/api/profile/github", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ profileUrl: url.trim(), profileId }), signal: AbortSignal.timeout(40000) });
      const data = await response.json() as GitHubImportResult | ApiError;
      if (!response.ok || isError(data)) { setShowGithubInput(true); setError(`${automatic ? "CV imported, but automatic GitHub import failed. " : ""}${isError(data) ? data.message : "GitHub import failed."}`); return; }
      setGithubData(data);
      setShowGithubInput(false);
      setRepoQuery("");
      setSelectedRepoIds(automatic ? [] : data.repositories.filter((repo) => repo.detailsStatus !== "skipped").map((repo) => repo.id));
      setMessage(`${automatic ? "GitHub link found in your CV and imported automatically. " : ""}Found ${data.coverage.discovered} public repositories; collected details for ${data.coverage.detailed}. ${automatic ? "Choose which projects to show recruiters." : "Review the projects before using them as evidence."}`);
    } catch { setShowGithubInput(true); setError(`${automatic ? "CV imported, but automatic GitHub import failed. " : ""}GitHub import did not finish. Please try again.`); }
    finally { setBusy(null); }
  }

  function toggleSkill(skill: string) {
    setConfirmedSkills((current) => current.includes(skill) ? current.filter((item) => item !== skill) : [...current, skill]);
  }

  function addSkill() {
    const skill = skillInput.trim().slice(0, 50);
    if (!skill || confirmedSkills.some((item) => item.toLowerCase() === skill.toLowerCase())) return;
    setConfirmedSkills((current) => [...current, skill]);
    setSkillInput("");
  }

  async function addWorkExample() {
    const title = exampleDraft.title.trim();
    const contribution = exampleDraft.contribution.trim();
    const description = exampleDraft.description.trim();
    const sourceUrl = exampleDraft.sourceUrl.trim();
    if (!title || !contribution || !description) { setError("Add a title, what you personally did, and a short description of the work."); return; }
    if (sourceUrl) {
      try {
        const url = new URL(sourceUrl);
        if (url.protocol !== "https:" || url.username || url.password) throw new Error("Invalid URL");
      } catch { setError("Use a public https:// link, or leave the link blank."); return; }
    }
    if (workExamples.length >= 6) { setError("Keep up to six work examples for this prototype."); return; }
    const id = crypto.randomUUID();
    setBusy("attachment"); setError("");
    try {
      const attachment = exampleFile ? await validateWorkFile(exampleFile) : null;
      if (exampleFile && attachment) await saveWorkFile(profileId, id, new File([exampleFile], attachment.name, { type: attachment.type }));
      setWorkExamples((current) => [...current, { id, title, contribution, description, sourceUrl: sourceUrl || null, attachment, selected: true }]);
      setExampleDraft({ title: "", contribution: "", description: "", sourceUrl: "" });
      setExampleFile(null);
      if (workFileInput.current) workFileInput.current.value = "";
    } catch (cause) { setError(cause instanceof Error ? cause.message : "The supporting file could not be added."); }
    finally { setBusy(null); }
  }

  function save() {
    if (standalone && !cvMode) { setError("Upload a CV and review the imported details before continuing."); setView("edit"); return; }
    if (busy) return;
    if (!draft.name.trim()) { setError("Add your name before confirming your profile."); setView("edit"); return; }
    onSave({ id: profileId, name: draft.name.trim(), headline: draft.headline.trim(), summary: draft.summary.trim(), experience: draft.experience.trim(), confirmedSkills, selectedRepoIds, workExamples }, githubData);
  }

  const preview = draft.name.trim() ? { id: profileId, ...draft, confirmedSkills, selectedRepoIds, workExamples } : null;

  return <div className={standalone ? "onboarding-shell" : "explain-backdrop"} onMouseDown={(event) => { if (!standalone && event.target === event.currentTarget) onClose(); }}>
    {standalone && <div className="onboarding-brand" aria-label="ZEIL">ZEIL<span>.</span></div>}
    <section ref={dialog} className={standalone ? "onboarding-card" : "explain-panel"} role={standalone ? undefined : "dialog"} aria-modal={standalone ? undefined : true} aria-labelledby="profile-panel-title">
      <div className="explain-header"><div><span className="feature-kicker">{standalone ? "STEP 1 · CREATE YOUR PROFILE" : "CANDIDATE PROFILE · PROTOTYPE"}</span><h2 id="profile-panel-title">{view === "edit" ? profile ? "Edit your profile" : "Create your profile" : "Recruiter preview"}</h2><p>{standalone ? "Upload your CV, review your details, then explore ZEIL." : view === "edit" ? "Review and update your experience." : "How your candidate-controlled evidence would appear."}</p></div>{!standalone && <button ref={closeButton} className="explain-close" onClick={onClose} aria-label="Close profile panel">×</button>}</div>
      {!standalone && <div className="profile-view-tabs"><button className={view === "edit" ? "selected" : ""} onClick={() => setView("edit")}>{profile ? "Edit profile" : "Build profile"}</button><button className={view === "recruiter" ? "selected" : ""} onClick={() => setView("recruiter")}>Recruiter preview</button></div>}
      <div className="explain-scroll">
        {view === "edit" ? <>
          <section className="profile-block"><div className="explain-section-heading"><span className="section-number">01</span><h3>Import your CV</h3></div><p className="profile-help">Choose a text-based PDF, DOCX, or TXT file (up to 5 MB). Fields are suggestions until you confirm them. A GitHub profile link in the CV will start a public-repository import automatically.</p><input className="profile-file" type="file" accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain" onChange={(event) => { const file = event.target.files?.[0]; if (file) { setCvFile(file); setCvMode(null); setGithubUrl(""); setGithubData(null); setShowGithubInput(false); setSelectedRepoIds([]); void importCv(file, "basic"); } }} /><div className="profile-actions"><button className="analysis-secondary" disabled={!cvFile || !!busy} onClick={() => { if (cvFile) void importCv(cvFile, "ai"); }}>{busy === "cv" ? "Importing…" : "Improve extraction with AI"}</button>{cvMode && <span className="profile-mode">{cvMode === "ai" ? "AI draft" : "Basic text draft"}</span>}</div></section>
          <section className="profile-block"><div className="explain-section-heading"><span className="section-number">02</span><h3>Review your details</h3></div><div className="profile-fields"><label>Name<input value={draft.name} maxLength={80} onChange={(event) => setDraft({ ...draft, name: event.target.value })} placeholder="Your name" /></label><label>Headline<input value={draft.headline} maxLength={120} onChange={(event) => setDraft({ ...draft, headline: event.target.value })} placeholder="Role or focus area" /></label><label>Short introduction<textarea value={draft.summary} maxLength={700} onChange={(event) => setDraft({ ...draft, summary: event.target.value })} placeholder="A few sentences about your work" /></label><label>Experience and projects<textarea value={draft.experience} maxLength={1600} onChange={(event) => setDraft({ ...draft, experience: event.target.value })} placeholder="Describe specific work you have done" /></label></div></section>
          <section className="profile-block">
            <div className="explain-section-heading"><span className="section-number">03</span><h3>Showcase your work</h3></div>
            <p className="profile-help">Add examples from any field: a service improvement, event, portfolio piece, community project, or other work. Describe your own contribution and optionally add a public link or supporting file. Files stay in this browser for the prototype and are not sent to Gemini; please do not share confidential employer material. These examples are candidate-provided, not independently verified.</p>
            <div className="profile-fields">
              <label>Work example title<input value={exampleDraft.title} maxLength={100} onChange={(event) => setExampleDraft({ ...exampleDraft, title: event.target.value })} placeholder="e.g. Coordinated a community event" /></label>
              <label>What you personally did<input value={exampleDraft.contribution} maxLength={180} onChange={(event) => setExampleDraft({ ...exampleDraft, contribution: event.target.value })} placeholder="e.g. Planned staffing and managed guest enquiries" /></label>
              <label>What the work involved<textarea value={exampleDraft.description} maxLength={500} onChange={(event) => setExampleDraft({ ...exampleDraft, description: event.target.value })} placeholder="Describe the work and any outcome you can support" /></label>
              <label>Public link (optional)<input type="url" value={exampleDraft.sourceUrl} maxLength={300} onChange={(event) => setExampleDraft({ ...exampleDraft, sourceUrl: event.target.value })} placeholder="https://..." /></label>
              <label>Supporting file (optional) · PDF, DOCX, PPTX, XLSX, TXT, CSV, or image · up to 5 MB<input ref={workFileInput} className="profile-file" type="file" accept=".pdf,.docx,.pptx,.xlsx,.txt,.csv,.png,.jpg,.jpeg,.webp,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/plain,text/csv,image/png,image/jpeg,image/webp" onChange={(event) => setExampleFile(event.target.files?.[0] ?? null)} /></label>
            </div>
            <button type="button" className="analysis-secondary work-add-button" onClick={() => void addWorkExample()} disabled={workExamples.length >= 6 || !!busy}>{busy === "attachment" ? "Saving file…" : "Add work example"}</button>
            {workExamples.length > 0 && <div className="work-example-list">{workExamples.map((item) => <article className="work-example-card" key={item.id}><div className="work-example-head"><strong>{item.title}</strong><button type="button" onClick={() => { setWorkExamples((current) => current.filter((example) => example.id !== item.id)); if (item.attachment) void deleteWorkFile(profileId, item.id).catch(() => setError("The old attachment could not be removed from this browser.")); }} aria-label={`Remove ${item.title}`}>Remove</button></div><p>{item.description}</p><small>Your contribution: {item.contribution}</small>{item.sourceUrl && <a href={item.sourceUrl} target="_blank" rel="noreferrer">View public link ↗</a>}{item.attachment && <WorkAttachmentLink profileId={profileId} example={item} />}<label><input type="checkbox" checked={item.selected} onChange={() => setWorkExamples((current) => current.map((example) => example.id === item.id ? { ...example, selected: !example.selected } : example))} /> Show to recruiters and use in job comparisons</label></article>)}</div>}
            <div className="github-connect">
              <div className="github-connect-heading"><div><h4>Have GitHub?</h4><p className="profile-help">Link your profile to add public repositories to your showcase. A GitHub link in your CV is imported automatically.</p></div><button type="button" className="analysis-secondary" onClick={() => setShowGithubInput((current) => !current)} aria-expanded={showGithubInput} aria-controls="github-link-form">{showGithubInput ? "Hide link" : githubData ? "Change link" : "Link GitHub"}</button></div>
              {showGithubInput && <div id="github-link-form" className="profile-inline"><input aria-label="GitHub profile URL" value={githubUrl} onChange={(event) => setGithubUrl(event.target.value)} placeholder="https://github.com/username" /><button className="analysis-secondary" disabled={!!busy || !githubUrl.trim()} onClick={() => void importGithub()}>{busy === "github" ? "Reading…" : "Import GitHub"}</button></div>}
              <p className="profile-help github-connect-note">Only public repositories are read. Review and select projects you can discuss; a link does not verify account ownership or individual contribution.</p>
            {githubData && <div className="github-import-summary">
              <strong>{githubData.profile.name || githubData.profile.username}</strong>
              <span>{githubData.coverage.discovered} public repositories · {githubData.coverage.detailed} with details</span>
              <a href={githubData.profile.url} target="_blank" rel="noreferrer">View GitHub profile ↗</a>
              <p className="profile-help">Job-specific suggestions consider active, original public repositories. Select projects you can discuss for your profile and recruiter preview. {selectedRepoIds.length} selected.</p>
              {eligibleRepos.length > 0 && <input className="repo-search" aria-label="Find a GitHub project" value={repoQuery} onChange={(event) => setRepoQuery(event.target.value)} placeholder="Find a project by name, description, or language" />}
              <ul className="repo-list">{matchingRepos.slice(0, 30).map((repo) => <li key={repo.id}>
                <label className="repo-choice"><input type="checkbox" checked={selectedRepoIds.includes(repo.id)} onChange={() => setSelectedRepoIds((current) => current.includes(repo.id) ? current.filter((id) => id !== repo.id) : [...current, repo.id])} />Include <strong>{repo.name}</strong></label><a href={repo.url} target="_blank" rel="noreferrer">View source ↗</a>
                <span>{repo.description || "No description"}{repo.primaryLanguage ? ` · ${repo.primaryLanguage}` : ""}{repo.detailsStatus === "skipped" ? " · Basic metadata" : ""}</span>
              </li>)}</ul>
              {matchingRepos.length > 30 && <small>Showing 30 of {matchingRepos.length} projects. Search to find another.</small>}
              {eligibleRepos.length === 0 && <p className="profile-muted">No active, original public repositories were found.</p>}
              {eligibleRepos.length > 0 && matchingRepos.length === 0 && <p className="profile-muted">No projects match that search.</p>}
            </div>}
            </div>
          </section>
          <section className="profile-block"><div className="explain-section-heading"><span className="section-number">04</span><h3>Confirm your skills</h3></div><p className="profile-help">Select only skills you can describe from your own experience. GitHub languages are suggestions, not proficiency ratings.</p>{suggestions.length ? <div className="skill-options">{suggestions.map((skill) => <label key={skill}><input type="checkbox" checked={confirmedSkills.includes(skill)} onChange={() => toggleSkill(skill)} />{skill}</label>)}</div> : <p className="profile-muted">Import a CV, connect GitHub, or add a skill manually.</p>}<div className="profile-inline"><input aria-label="Add a skill" value={skillInput} maxLength={50} onChange={(event) => setSkillInput(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); addSkill(); } }} placeholder="Add a skill you can explain" /><button className="analysis-secondary" onClick={addSkill} disabled={!skillInput.trim()}>Add skill</button></div></section>
          {error && <div className="analysis-error" role="alert"><strong>Could not complete this step</strong><p>{error}</p></div>}{message && <p className="profile-message" role="status">{message}</p>}
          <div className="profile-save-row"><button className="analysis-primary" onClick={save} disabled={!!busy}>{standalone ? "Continue to ZEIL" : "Save profile"}</button><span>Review before use. No account or database is connected.</span></div>
        </> : <>
          {!preview ? <div className="empty-state"><h3>No confirmed profile yet</h3><p>Build a profile to see the recruiter-facing preview.</p><button className="text-action" onClick={() => setView("edit")}>Build profile →</button></div> : <><div className="example-banner"><strong>Preview only</strong><span>Candidate-confirmed details appear below. The role brief may suggest other repositories from the public GitHub link. This is not an assessment or hiring decision.</span></div><section className="profile-block"><span className="feature-kicker">CANDIDATE</span><h3 className="recruiter-name">{preview.name}</h3><p className="recruiter-headline">{preview.headline || "No headline provided"}</p><p className="recruiter-text">{preview.summary || "No introduction provided."}</p></section><section className="profile-block"><h3>Confirmed skills</h3>{preview.confirmedSkills.length ? <div className="recruiter-skills">{preview.confirmedSkills.map((skill) => <span key={skill}>{skill}</span>)}</div> : <p className="profile-muted">No skills confirmed yet.</p>}</section><section className="profile-block"><h3>Experience</h3><p className="recruiter-text preline">{preview.experience || "No experience details provided yet."}</p></section><section className="profile-block"><h3>Showcase your work</h3><p className="profile-help">Candidate-provided examples; contributions and outcomes are not independently verified.</p>{preview.workExamples.filter((item) => item.selected).length ? preview.workExamples.filter((item) => item.selected).map((item) => <article className="recruiter-project" key={item.id}><strong>{item.title}</strong><p>{item.description}</p><small>Candidate-reported contribution: {item.contribution}</small>{item.sourceUrl && <p><a href={item.sourceUrl} target="_blank" rel="noreferrer">View supplied link ↗</a></p>}{item.attachment && <p><WorkAttachmentLink profileId={profileId} example={item} /></p>}</article>) : <p className="profile-muted">No work examples selected.</p>}<div className="showcase-github-preview"><h4>Public GitHub projects</h4>{githubData ? <><p className="profile-help">Account ownership is unverified. {githubData.coverage.detailed} of {githubData.coverage.discovered} public repositories were inspected in detail; only candidate-selected projects are listed below. The role brief can consider other public repositories. Languages and activity do not measure proficiency.</p>{githubData.repositories.filter((repo) => preview.selectedRepoIds.includes(repo.id)).map((repo) => <article className="recruiter-project" key={repo.id}><a href={repo.url} target="_blank" rel="noreferrer">{repo.name} ↗</a><p>{repo.description || "No description provided."}</p><small>{Object.keys(repo.languages).slice(0, 4).join(" · ") || "Languages not detected"}{repo.detailsStatus === "partial" ? " · Partial data" : ""}</small>{repo.pushedAt && <small className="project-activity">Last public push: {repo.pushedAt.slice(0, 10)}. Recent repository commits: {repo.recentCommits.length} retrieved.</small>}{repo.contributors.some((person) => person.login.toLowerCase() === githubData.profile.username.toLowerCase()) && <small className="project-activity">GitHub lists this account among repository contributors.</small>}</article>)}{preview.selectedRepoIds.length === 0 && <p className="profile-muted">No projects selected for this view.</p>}</> : <p className="profile-muted">No GitHub profile connected.</p>}</div></section><RecruiterEvidenceBrief profileId={preview.id} github={githubData} selectedRepoIds={preview.selectedRepoIds} workExamples={preview.workExamples} /></>}
        </>}
      </div>
    </section>
  </div>;
}
