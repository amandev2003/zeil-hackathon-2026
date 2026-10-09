"use client";

import { type FormEvent, useEffect, useMemo, useState } from "react";
import WhyThisJobPanel from "./WhyThisJobPanel";
import CandidateProfilePanel from "./CandidateProfilePanel";
import Icon from "./ZeilIcon";
import { loadRecruiterSnapshot, saveRecruiterSnapshot } from "../lib/recruiter-session";
import { scoreRoleEvidence } from "../lib/role-evidence-score";
import type { JobForAnalysis } from "../types/why-this-job";
import type { CandidateProfile, GitHubImportResult } from "../types/candidate";

type Job = JobForAnalysis & {
  arrangement: string;
  type: string;
  initials: string;
  tone: string;
  status: "for-you" | "saved" | "applied" | "passed" | "closed";
  verified?: boolean;
};

const jobs: Job[] = [
  { id: "role-demo-mixed", company: "Kauri Labs", title: "Junior Applied AI Engineer", location: "Auckland", arrangement: "Hybrid", type: "Full time", initials: "K", tone: "mint", status: "for-you",
    description: "Kauri Labs is looking for a Junior Applied AI Engineer in Auckland to work on retrieval-augmented generation (RAG) products. Build Python applications for document workflows. Use LangChain and FAISS to retrieve information from documents. Create interactive prototypes with Streamlit and explain results to teammates. Run repeatable evaluations of RAG answer quality. Package services with Docker and deploy them to AWS with support from senior engineers.",
    requirements: [{ quote: "Build Python applications", terms: ["Python"] }, { quote: "Use LangChain and FAISS to retrieve information from documents", terms: ["LangChain", "FAISS"] }, { quote: "Create interactive prototypes with Streamlit", terms: ["Streamlit"] }, { quote: "Run repeatable evaluations of RAG answer quality", terms: ["RAG", "evaluations"] }, { quote: "Package services with Docker and deploy them to AWS", terms: ["Docker", "AWS"] }] },
  { id: "role-1", company: "Northstar Studio", title: "Software Engineering Intern", location: "Auckland", arrangement: "Hybrid", type: "Internship", initials: "N", tone: "lilac", status: "for-you", verified: true,
    description: "Northstar Studio is looking for a Software Engineering Intern in Auckland. Experience with React and TypeScript will help you build thoughtful interfaces. You will collaborate with designers to turn ideas into working features. Familiarity with automated testing is helpful.",
    requirements: [{ quote: "Experience with React and TypeScript", terms: ["React", "TypeScript"] }, { quote: "collaborate with designers", terms: ["collaborated", "designers"] }, { quote: "Familiarity with automated testing", terms: ["automated testing"] }] },
  { id: "role-2", company: "Harbour Labs", title: "AI Product Intern", location: "Auckland", arrangement: "On site", type: "Internship", initials: "H", tone: "mint", status: "for-you", verified: true,
    description: "Harbour Labs is hiring an AI Product Intern in Auckland. You will use Python to explore product data and collaborate with researchers. Experience evaluating AI features with users is valued. Clear communication of findings is important.",
    requirements: [{ quote: "use Python to explore product data", terms: ["Python"] }, { quote: "evaluating AI features with users", terms: ["AI", "users"] }, { quote: "Clear communication of findings", terms: ["findings"] }] },
  { id: "role-3", company: "Fieldwork Digital", title: "Graduate Product Engineer", location: "Wellington", arrangement: "Hybrid", type: "Full time", initials: "F", tone: "peach", status: "for-you",
    description: "Fieldwork Digital is seeking a Graduate Product Engineer in Wellington. Build user-facing products with React and TypeScript. Work across teams to ship updates. Deploy applications to cloud platforms with guidance from senior engineers.",
    requirements: [{ quote: "Build user-facing products with React and TypeScript", terms: ["React", "TypeScript"] }, { quote: "Work across teams to ship updates", terms: ["team"] }, { quote: "Deploy applications to cloud platforms", terms: ["cloud"] }] },
  { id: "role-4", company: "Openlane", title: "Junior Data Analyst", location: "Auckland", arrangement: "Flexible", type: "Full time", initials: "O", tone: "blue", status: "for-you",
    description: "Openlane is looking for a Junior Data Analyst in Auckland. Use Python and SQL to analyse data. Build dashboards that make findings easy to understand. Present recommendations to stakeholders and help teams act on what they learn.",
    requirements: [{ quote: "Use Python and SQL to analyse data", terms: ["Python", "SQL"] }, { quote: "Build dashboards that make findings easy to understand", terms: ["dashboard"] }, { quote: "Present recommendations to stakeholders", terms: ["stakeholders"] }] },
  { id: "role-5", company: "Koru Systems", title: "Frontend Developer Intern", location: "Remote, NZ", arrangement: "Remote", type: "Internship", initials: "K", tone: "yellow", status: "for-you", verified: true,
    description: "Koru Systems is hiring a Frontend Developer Intern for a remote New Zealand team. Create interfaces with React and TypeScript. Apply accessibility practices in every release. Collaborate effectively in a remote team and share progress clearly.",
    requirements: [{ quote: "Create interfaces with React and TypeScript", terms: ["React", "TypeScript"] }, { quote: "Apply accessibility practices in every release", terms: ["accessibility"] }, { quote: "Collaborate effectively in a remote team", terms: ["remote"] }] },
];

const tabs = [
  ["for-you", "For you"], ["saved", "Saved"], ["applied", "Applied"], ["passed", "Passed"], ["closed", "Closed"],
] as const;

export default function CandidateHome() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number][0]>("for-you");
  const [saved, setSaved] = useState<string[]>(["role-4"]);
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [submittedLocation, setSubmittedLocation] = useState("");
  const [notice, setNotice] = useState("");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [profileView, setProfileView] = useState<"edit" | "recruiter" | null>(null);
  const [profile, setProfile] = useState<CandidateProfile | null>(null);
  const [github, setGithub] = useState<GitHubImportResult | null>(null);

  useEffect(() => { window.scrollTo(0, 0); }, []);
  useEffect(() => {
    const saved = loadRecruiterSnapshot();
    if (saved) { setProfile(saved.profile); setGithub(saved.github); }
  }, []);
  useEffect(() => {
    if (profile) saveRecruiterSnapshot(profile, github);
  }, [profile, github]);

  function openRecruiterWorkspace() {
    if (!profile) return;
    if (!saveRecruiterSnapshot(profile, github)) {
      setNotice("Could not carry this profile to the recruiter workspace in this tab.");
      return;
    }
    window.location.assign("/recruiter");
  }

  const profileEvidence = profile ? [
    profile.headline,
    profile.summary,
    profile.experience,
    profile.confirmedSkills.length ? `Candidate-confirmed skills: ${profile.confirmedSkills.join(", ")}.` : "",
    ...profile.workExamples.filter((example) => example.selected).map((example) =>
      `Candidate-provided work example ${example.title}: ${example.description} Candidate says their contribution was: ${example.contribution}.${example.sourceUrl ? ` Public link supplied: ${example.sourceUrl}` : " No public link supplied."}`),
    ...(github?.repositories.filter((repo) => profile.selectedRepoIds.includes(repo.id)).map((repo) =>
      `Public GitHub repository ${repo.name}: ${repo.description || "No description"}. Repository languages: ${Object.keys(repo.languages).join(", ") || "not detected"}. Source: ${repo.url}`) ?? []),
  ].filter(Boolean).join("\n").slice(0, 3000) : undefined;
  const jobScores = useMemo(() => new Map(jobs.map((job) => [job.id, profileEvidence ? scoreRoleEvidence(job, profileEvidence) : null])), [profileEvidence]);

  const visibleJobs = useMemo(() => jobs.filter((job) => {
    const statusMatch = activeTab === "for-you" ? job.status === "for-you" : activeTab === "saved" ? saved.includes(job.id) : false;
    const queryMatch = !submittedQuery || `${job.title} ${job.company}`.toLowerCase().includes(submittedQuery.toLowerCase());
    const locationMatch = !submittedLocation || job.location.toLowerCase().includes(submittedLocation.toLowerCase());
    return statusMatch && queryMatch && locationMatch;
  }), [activeTab, saved, submittedQuery, submittedLocation]);

  function searchJobs(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmittedQuery(query.trim());
    setSubmittedLocation(location.trim());
    setActiveTab("for-you");
  }

  function toggleSave(job: Job) {
    const wasSaved = saved.includes(job.id);
    setSaved((current) => wasSaved ? current.filter((id) => id !== job.id) : [...current, job.id]);
    setNotice(wasSaved ? `${job.title} removed from saved jobs` : `${job.title} saved`);
    window.setTimeout(() => setNotice(""), 2600);
  }

  function showTemplateNotice(action: string) {
    setNotice(`${action} is a template placeholder — connect it after the challenge is released.`);
    window.setTimeout(() => setNotice(""), 3200);
  }

  if (!profile) {
    return <CandidateProfilePanel standalone initialView="edit" profile={null} github={null} onSave={(confirmed, evidence) => {
      setProfile(confirmed);
      setGithub(evidence);
      window.scrollTo({ top: 0, behavior: "instant" });
    }} onClose={() => {}} />;
  }

  return (
    <main className="app-shell">
      <aside className="sidebar" aria-label="Main navigation">
        <a className="wordmark" href="#home" aria-label="ZEIL candidate home">ZEIL<span>.</span></a>
        <nav className="primary-nav">
          <button className="nav-item active" aria-current="page" onClick={() => setActiveTab("for-you")}><span className="nav-icon"><Icon name="home" /></span><span>Home</span></button>
          <button className="nav-item" onClick={() => setActiveTab("for-you")}><span className="nav-icon"><Icon name="briefcase" /></span><span>For You</span></button>
          <button className="nav-item" onClick={() => setActiveTab("saved")}><span className="nav-icon"><Icon name="bookmark" /></span><span>Track</span></button>
        </nav>
        <div className="sidebar-bottom">
          <button className="round-action" aria-label="Messages" onClick={() => showTemplateNotice("Messages")}><Icon name="chat" /></button>
          <button className="round-action" aria-label="Notifications" onClick={() => showTemplateNotice("Notifications")}><Icon name="bell" /></button>
          <button className="avatar" aria-label="Account menu" onClick={() => showTemplateNotice("Account menu")}>{profile.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}</button>
        </div>
      </aside>

      <section className="workspace" id="home">
        <header className="topbar">
          <form className="job-search" onSubmit={searchJobs}>
            <label className="search-field"><Icon name="search" /><span className="sr-only">Job title, keywords, or company</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Job title, keywords, or company" /></label>
            <span className="search-divider" />
            <label className="search-field location-field"><Icon name="pin" /><span className="sr-only">Location</span><input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Choose location" /></label>
            <button type="submit" className="primary-button">Find jobs <Icon name="arrow" size={16} /></button>
          </form>
          <span className="sample-badge"><span className="sample-dot" /> Template preview</span>
        </header>

        <div className="content-wrap">
          <div className="welcome-row">
            <div><p className="eyebrow">YOUR NEXT MOVE STARTS HERE</p><h1>Welcome, <span>{profile.name.trim().split(/\s+/)[0]}</span></h1><p className="welcome-subtitle">A clearer way to find work that fits the way you want to grow.</p></div>
            <button className="profile-progress" onClick={() => setProfileView("edit")}><span className="progress-ring">✓</span><span><strong>Profile ready</strong><small>Review your evidence</small></span><Icon name="chevron" size={17} /></button>
          </div>

          <section className="shortcut-grid" aria-label="Quick actions">
            <article className="shortcut-card matches-card"><div className="shortcut-topline"><span className="shortcut-icon lavender"><Icon name="briefcase" /></span><span className="count-pill">{jobs.filter((job) => job.status === "for-you").length} new</span></div><h2>Jobs picked for you</h2><p>Fresh opportunities chosen around your interests and next step.</p><button className="text-action dark-action" onClick={() => { setActiveTab("for-you"); document.getElementById("jobs")?.scrollIntoView({ behavior: "smooth" }); }}>Explore your matches <Icon name="arrow" size={16} /></button></article>
            <article className="shortcut-card copilot-card"><div className="shortcut-topline"><span className="shortcut-icon lilac-strong"><Icon name="spark" /></span><span className="tiny-label">ZEIL COPILOT</span></div><h2>Make your next move</h2><p>Practical tools to help you show up ready for your next role.</p><div className="button-row"><button className="outline-button" onClick={() => showTemplateNotice("CV Optimiser")}>CV Optimiser</button><button className="outline-button" onClick={() => showTemplateNotice("AI Interviewer")}>AI Interviewer</button></div></article>
            <article className="shortcut-card profile-card"><div className="shortcut-topline"><span className="shortcut-icon mint"><Icon name="edit" /></span><span className="tiny-label">YOUR PROFILE</span></div><h2>Your profile is ready</h2><p>Review your skills and selected work examples.</p><div className="button-row"><button className="text-action" onClick={() => setProfileView("edit")}>Edit profile <Icon name="arrow" size={16} /></button><button className="text-action" onClick={openRecruiterWorkspace}>Recruiter workspace <Icon name="arrow" size={16} /></button></div></article>
            <article className="shortcut-card preferences-card"><div className="shortcut-topline"><span className="shortcut-icon peach"><Icon name="pin" /></span><span className="tiny-label">YOUR PREFERENCES</span></div><h2>Set your direction</h2><p>AI Intern · Auckland, New Zealand</p><button className="text-action" onClick={() => showTemplateNotice("Job preferences")}>Edit preferences <Icon name="arrow" size={16} /></button></article>
          </section>

          <section className="jobs-panel" id="jobs" aria-labelledby="jobs-heading">
            <div className="jobs-heading-row"><div><p className="eyebrow">A GOOD PLACE TO BEGIN</p><h2 id="jobs-heading">Opportunities for you <span className="result-count">{visibleJobs.length}</span></h2></div><button className="view-all" onClick={() => showTemplateNotice("View all jobs")}>View all <Icon name="chevron" size={18} /></button></div>
            <div className="tabs" role="tablist" aria-label="Job application status">
              {tabs.map(([id, label]) => <button key={id} role="tab" aria-selected={activeTab === id} className={`tab ${activeTab === id ? "selected" : ""}`} onClick={() => setActiveTab(id)}>{label}{id === "saved" && saved.length > 0 && <span className="tab-count">{saved.length}</span>}</button>)}
            </div>
            {visibleJobs.length ? <div className="job-grid">{visibleJobs.map((job) => <article className="job-card" key={job.id}>
              <div className="company-mark"><span className={`company-monogram ${job.tone}`}>{job.initials}</span><div className="company-copy"><span className="company-name">{job.company}{job.verified && <span className="verified" aria-label="Verified company">✓</span>}</span><span className="job-tag">{job.type}</span></div><button className={`save-button ${saved.includes(job.id) ? "is-saved" : ""}`} aria-label={saved.includes(job.id) ? `Remove ${job.title} from saved jobs` : `Save ${job.title}`} onClick={() => toggleSave(job)}><Icon name="bookmark" size={18} /></button></div>
              <h3>{job.title}</h3><p className="job-location"><Icon name="pin" size={15} />{job.location}</p>
              {jobScores.get(job.id) && <div className="job-evidence-score" aria-label={`Profile evidence for ${job.title}: ${jobScores.get(job.id)!.value.toFixed(1)} out of 10`}><strong>{jobScores.get(job.id)!.value.toFixed(1)}<small>/10</small></strong><span>Profile evidence <small>{jobScores.get(job.id)!.evidenced}/{jobScores.get(job.id)!.total} requirements mentioned</small></span></div>}
              <div className="job-card-footer"><span>{job.arrangement}</span><button onClick={() => setSelectedJob(job)}>Why this job? <Icon name="spark" size={14} /></button></div>
            </article>)}</div> : <div className="empty-state"><span className="empty-icon"><Icon name={activeTab === "saved" ? "bookmark" : "search"} size={22} /></span><h3>{activeTab === "saved" ? "No saved roles yet" : `No ${tabs.find(([id]) => id === activeTab)?.[1].toLowerCase()} roles to show`}</h3><p>{activeTab === "saved" ? "Save a role that catches your eye and it will appear here." : "When you update a role, it will appear here."}</p><button className="text-action" onClick={() => setActiveTab("for-you")}>Explore suggested roles <Icon name="arrow" size={16} /></button></div>}
            <p className="sample-note">Example listings for layout preview. Scores use the same keyword check on your profile and selected work evidence before and after AI analysis. They do not predict suitability or replace reading the role.</p>
          </section>
          <footer className="page-footer"><span>Made for your next chapter.</span><span>Candidate home starter <i>·</i> 2026</span></footer>
        </div>
      </section>

      {selectedJob && <WhyThisJobPanel key={selectedJob.id} job={selectedJob} profileId={profile.id} initialProfileText={profileEvidence} githubRepositories={github?.repositories ?? []} selectedRepoIds={profile.selectedRepoIds} workExamples={profile.workExamples} onClose={() => setSelectedJob(null)} />}
      {profileView && <CandidateProfilePanel key={profileView} initialView={profileView} profile={profile} github={github} onSave={(confirmed, evidence) => { setProfile(confirmed); setGithub(evidence); setProfileView(null); setNotice("Profile saved in this browser tab for the prototype."); }} onClose={() => setProfileView(null)} />}
      {notice && <div className="toast" role="status"><span className="toast-mark"><Icon name="spark" size={16} /></span>{notice}<button aria-label="Dismiss message" onClick={() => setNotice("")}><Icon name="close" size={16} /></button></div>}
    </main>
  );
}
