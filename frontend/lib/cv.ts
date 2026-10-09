import type { ProfileDraft } from "../types/candidate";

const skillNames = ["React", "TypeScript", "JavaScript", "Python", "SQL", "Next.js", "Node.js", "Java", "C#", "C++", "Go", "Rust", "AWS", "Azure", "Docker", "Kubernetes", "Git", "Figma", "TensorFlow", "PyTorch", "FastAPI", "Flask", "Express", "PostgreSQL", "MySQL", "HTML", "CSS"];

export function basicDraftFromText(rawText: string): ProfileDraft {
  const lines = rawText.split(/\r?\n/).map((line) => line.replace(/\s+/g, " ").trim()).filter(Boolean);
  const name = lines.find((line) => /^[\p{L}' -]{3,70}$/u.test(line) && line.split(/\s+/).length <= 4 && !/^(summary|profile|experience|education|skills|projects)$/i.test(line)) ?? "";
  const headline = lines.find((line) => line !== name && line.length >= 8 && line.length <= 100 && !line.includes("@") && !/\b(phone|email|linkedin|github)\b/i.test(line)) ?? "";
  const text = lines.join("\n");
  const suggestedSkills = skillNames.filter((skill) => new RegExp(`(^|[^a-z0-9])${skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=$|[^a-z0-9])`, "i").test(text));
  const sectionHeading = /^(summary|profile|about me|work experience|professional experience|relevant experience|experience|education|skills|projects|certifications)\s*:?$/i;
  const section = (heading: RegExp, maxLines: number) => {
    const start = lines.findIndex((line) => heading.test(line));
    if (start < 0) return "";
    const end = lines.findIndex((line, index) => index > start && sectionHeading.test(line));
    return lines.slice(start + 1, end < 0 ? start + 1 + maxLines : Math.min(end, start + 1 + maxLines)).join("\n");
  };
  const experience = section(/^(work |professional |relevant )?experience\s*:?$/i, 8).slice(0, 1200);
  const summary = (section(/^(summary|profile|about me)\s*:?$/i, 4) || lines.filter((line) => line !== name && line !== headline && !sectionHeading.test(line)).slice(0, 2).join(" ")).slice(0, 450);
  return { name, headline, summary, experience, suggestedSkills };
}
