"use client";

import { useEffect, useState } from "react";
import { getWorkFile } from "../lib/work-attachments";
import type { WorkExample } from "../types/candidate";

export default function WorkAttachmentLink({ profileId, example }: { profileId: string; example: WorkExample }) {
  const [url, setUrl] = useState("");
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    if (!example.attachment) return;
    let active = true;
    let objectUrl = "";
    void getWorkFile(profileId, example.id).then((file) => {
      if (!active) return;
      if (!file) { setUnavailable(true); return; }
      objectUrl = URL.createObjectURL(file);
      setUrl(objectUrl);
    }).catch(() => { if (active) setUnavailable(true); });
    return () => { active = false; if (objectUrl) URL.revokeObjectURL(objectUrl); };
  }, [profileId, example.id, example.attachment]);

  if (!example.attachment) return null;
  if (unavailable) return <span className="work-file-unavailable">{example.attachment.name} · file unavailable in this browser</span>;
  const previewable = /^(application\/pdf|image\/|text\/)/.test(example.attachment.type);
  return url ? <a className="work-file-link" href={url} target={previewable ? "_blank" : undefined} rel={previewable ? "noreferrer" : undefined} download={previewable ? undefined : example.attachment.name}>{previewable ? "Open" : "Download"} {example.attachment.name} ↗</a>
    : <span className="work-file-unavailable">Loading {example.attachment.name}…</span>;
}
