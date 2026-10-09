"use client";

import { type FormEvent, useEffect, useState } from "react";
import { loadRecruiterSnapshot } from "../lib/recruiter-session";
import Icon from "./ZeilIcon";

export default function RecruiterHome() {
  const [ready, setReady] = useState(false);
  const [hasProfile, setHasProfile] = useState(false);
  const [shortlistedCount, setShortlistedCount] = useState(0);
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [filters, setFilters] = useState({ query: "", location: "" });
  const [notice, setNotice] = useState("");
  const projectVisible = "junior applied ai engineer".includes(filters.query.toLowerCase()) && "auckland".includes(filters.location.toLowerCase());

  function searchProjects(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFilters({ query: query.trim(), location: location.trim() });
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  }

  useEffect(() => {
    const snapshot = loadRecruiterSnapshot();
    setHasProfile(Boolean(snapshot));
    if (snapshot) {
      try {
        const stored = sessionStorage.getItem(`zeil-recruiter-review-${snapshot.profile.id}`);
        const value: unknown = stored ? JSON.parse(stored) : null;
        const ids = value && typeof value === "object" ? (value as { shortlistedIds?: unknown }).shortlistedIds : null;
        setShortlistedCount(Array.isArray(ids) ? ids.filter((id): id is string => typeof id === "string").length : 0);
      } catch { setShortlistedCount(0); }
    }
    setReady(true);
  }, []);

  return <main className="app-shell recruiter-home">
    <aside className="sidebar" aria-label="Recruiter navigation">
      <a className="wordmark" href="/recruiter" aria-label="ZEIL recruiter home">ZEIL<span>.</span></a>
      <nav className="primary-nav">
        <a className="nav-item active" aria-current="page" href="/recruiter"><span className="nav-icon"><Icon name="home" /></span><span>Home</span></a>
        <a className="nav-item" href="#projects"><span className="nav-icon"><Icon name="briefcase" /></span><span>Projects</span></a>
        <a className="nav-item" href="/recruiter/project?view=pipeline"><span className="nav-icon"><Icon name="bookmark" /></span><span>Shortlist</span></a>
      </nav>
      <div className="sidebar-bottom"><button className="round-action" aria-label="Messages" onClick={() => setNotice("Messages are not connected in this prototype.")}><Icon name="chat" /></button><button className="round-action" aria-label="Notifications" onClick={() => setNotice("Notifications are not connected in this prototype.")}><Icon name="bell" /></button><a className="avatar" href="/" aria-label="Switch to candidate view">R</a></div>
    </aside>
    <section className="workspace">
      <header className="topbar">
        <form className="job-search" onSubmit={searchProjects}>
          <label className="search-field"><Icon name="search" /><span className="sr-only">Project title or keyword</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Project title or keyword" /></label>
          <span className="search-divider" />
          <label className="search-field location-field"><Icon name="pin" /><span className="sr-only">Location</span><input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Choose location" /></label>
          <button type="submit" className="primary-button">Find projects <Icon name="arrow" size={16} /></button>
        </form>
        <span className="sample-badge"><span className="sample-dot" /> Template preview</span>
      </header>
      <div className="content-wrap">
        <div className="welcome-row"><div><p className="eyebrow">YOUR HIRING WORKSPACE</p><h1>Welcome, <span>recruiter</span></h1><p className="welcome-subtitle">A clearer way to find and shortlist talent.</p></div><a className="profile-progress" href="/recruiter/project"><span className="progress-ring">✓</span><span><strong>Project ready</strong><small>Review candidate evidence</small></span><Icon name="chevron" size={17} /></a></div>
        <section className="shortcut-grid" aria-label="Recruiter quick actions">
          <article className="shortcut-card matches-card"><div className="shortcut-topline"><span className="shortcut-icon lavender"><Icon name="briefcase" /></span><span className="count-pill">1 active</span></div><h2>Projects in progress</h2><p>Pick up your recruitment project and review the people in it.</p><a className="text-action dark-action" href="#projects">Explore projects <Icon name="arrow" size={16} /></a></article>
          <article className="shortcut-card copilot-card"><div className="shortcut-topline"><span className="shortcut-icon lilac-strong"><Icon name="spark" /></span><span className="tiny-label">ZEIL COPILOT</span></div><h2>Find the right talent</h2><p>Compare candidates against what the role needs.</p><div className="button-row"><a className="outline-button" href="/recruiter/project">Review candidates</a><a className="outline-button" href="/recruiter/project">Role criteria</a></div></article>
          <article className="shortcut-card profile-card"><div className="shortcut-topline"><span className="shortcut-icon mint"><Icon name="edit" /></span><span className="tiny-label">YOUR PIPELINE</span></div><h2>{shortlistedCount} shortlisted</h2><p>Open a candidate to prepare a personal reply for your review.</p><a className="text-action" href="/recruiter/project?view=pipeline">View shortlist <Icon name="arrow" size={16} /></a></article>
          <article className="shortcut-card preferences-card"><div className="shortcut-topline"><span className="shortcut-icon peach"><Icon name="pin" /></span><span className="tiny-label">CANDIDATE VIEW</span></div><h2>See the other side</h2><p>Understand the candidate experience behind the profile.</p><a className="text-action" href="/">Candidate home <Icon name="arrow" size={16} /></a></article>
        </section>
        <section className="jobs-panel" id="projects" aria-labelledby="projects-heading">
          <div className="jobs-heading-row"><div><p className="eyebrow">A GOOD PLACE TO BEGIN</p><h2 id="projects-heading">Projects <span className="result-count">{projectVisible ? 1 : 0}</span></h2></div><a className="view-all" href="/recruiter/project">View project <Icon name="chevron" size={18} /></a></div>
          <nav className="tabs" aria-label="Recruitment project status"><span className="tab selected" aria-current="page">Active</span><a className="tab recruiter-tab-link" href="/recruiter/project?view=pipeline">Shortlisted <span className="tab-count">{shortlistedCount}</span></a></nav>
          {projectVisible ? <div className="recruiter-project-grid"><a className="job-card recruiter-project-card" href="/recruiter/project"><div className="company-mark"><span className="company-monogram lilac"><Icon name="briefcase" size={18} /></span><div className="company-copy"><span className="company-name">Recruitment project</span><span className="job-tag">Example role</span></div><span className="recruiter-project-status">Active</span></div><h3>Junior Applied AI Engineer</h3><p className="job-location"><Icon name="pin" size={15} />Auckland</p><div className="job-evidence-score"><strong>{ready ? hasProfile ? 3 : 0 : "–"}</strong><span>Profiles to review<small>{shortlistedCount} shortlisted · candidate evidence</small></span></div><div className="job-card-footer"><span>Role project</span><span>Open project <Icon name="spark" size={14} /></span></div></a></div> : <div className="empty-state"><span className="empty-icon"><Icon name="search" size={22} /></span><h3>No matching projects</h3><p>Try searching for Junior Applied AI Engineer or Auckland.</p><button className="text-action" onClick={() => { setQuery(""); setLocation(""); setFilters({ query: "", location: "" }); }}>Show active project <Icon name="arrow" size={16} /></button></div>}
          <p className="sample-note">This is a prototype recruitment project. Candidate data and shortlist decisions remain in this browser tab; no email is sent.</p>
        </section>
        <footer className="page-footer"><span>Made for better hiring conversations.</span><span>Recruiter home prototype · 2026</span></footer>
      </div>
    </section>
    {notice && <div className="toast" role="status"><span className="toast-mark"><Icon name="spark" size={16} /></span>{notice}<button aria-label="Dismiss message" onClick={() => setNotice("")}><Icon name="close" size={16} /></button></div>}
  </main>;
}
