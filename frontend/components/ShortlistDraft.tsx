"use client";

import { useCallback, useEffect, useState } from "react";
import type { ShortlistMessageError, ShortlistMessageResult } from "../types/shortlist-message";
import styles from "./RecruiterWorkspace.module.css";

type Props = { candidateId: string; candidateName: string; headline: string; roleTitle: string; fictional: boolean };

export default function ShortlistDraft({ candidateId, candidateName, headline, roleTitle, fictional }: Props) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const [source, setSource] = useState<"Gemini" | "Basic template" | "">("");
  const firstName = candidateName.trim().split(/\s+/)[0] || "candidate";

  const generate = useCallback(async (signal?: AbortSignal) => {
    setBusy(true); setError(""); setCopyStatus("");
    try {
      const response = await fetch("/api/recruiter/shortlist-message", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ candidateId, firstName, roleTitle, headline }),
        signal: signal ?? AbortSignal.timeout(40000),
      });
      const result: ShortlistMessageResult | ShortlistMessageError = await response.json();
      if (!response.ok || result.status !== "success") throw new Error(result.status === "error" ? result.message : "Could not generate the draft.");
      setSubject(result.subject); setBody(result.body);
      setSource("Gemini");
    } catch (cause) {
      if (signal?.aborted) return;
      setError(cause instanceof Error && (cause.name === "TimeoutError" || cause.name === "AbortError") ? "The draft took too long. Try again." : cause instanceof Error ? cause.message : "Could not generate the draft.");
    } finally { if (!signal?.aborted) setBusy(false); }
  }, [candidateId, firstName, roleTitle, headline]);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => void generate(controller.signal), 0);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [generate]);

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(`Subject: ${subject.trim()}\n\n${body.trim()}`);
      setCopyStatus("Copied. Review it in your email client before sending.");
    } catch { setCopyStatus("Copy failed. Select and copy the text manually."); }
  }

  function useTemplate() {
    setSubject(`Shortlisted for ${roleTitle}`);
    setBody(`Hi ${firstName},\n\nWe wanted to let you know that your profile has been shortlisted for the ${roleTitle} role. Our team will follow up with next steps.\n\nRecruitment team`);
    setSource("Basic template"); setError(""); setCopyStatus("");
  }

  return <section className={styles.draftPanel} aria-labelledby="shortlist-draft-title">
    <div className={styles.draftHead}><div><span className={styles.kicker}>SHORTLIST FOLLOW-UP</span><h3 id="shortlist-draft-title">Message for {firstName}</h3></div><span className={styles.draftBadge}>{source ? `${source} · draft` : "Draft only"}</span></div>
    <p className={styles.draftNotice}>This editable message is for your review and copy. No email is sent by the prototype.{fictional ? " This candidate is fictional demo data." : ""}</p>
    {busy ? <p className={styles.draftLoading} role="status">Gemini is drafting a shortlisting reply…</p> : null}
    {error && <p className={styles.rankError} role="alert">{error}</p>}
    {!busy && (subject || body) && <div className={styles.draftFields}>
      <label htmlFor={`draft-subject-${candidateId}`}>Subject</label><input id={`draft-subject-${candidateId}`} value={subject} maxLength={150} onChange={(event) => { setSubject(event.target.value); setCopyStatus(""); }} />
      <label htmlFor={`draft-body-${candidateId}`}>Message</label><textarea id={`draft-body-${candidateId}`} value={body} maxLength={1500} onChange={(event) => { setBody(event.target.value); setCopyStatus(""); }} />
    </div>}
    <div className={styles.draftActions}><button className={styles.secondaryButton} type="button" onClick={useTemplate} disabled={busy}>Use basic template</button><button className={styles.secondaryButton} type="button" onClick={() => void generate()} disabled={busy}>Generate again</button><button className={styles.primaryButton} type="button" onClick={() => void copyDraft()} disabled={busy || !subject.trim() || !body.trim()}>Copy email draft</button></div>
    {copyStatus && <p className={styles.copyStatus} role="status">{copyStatus}</p>}
  </section>;
}
