import type { GitHubRepository } from "../types/candidate";
import type { JobForAnalysis } from "../types/why-this-job";

export type ProjectRecommendation = {
  repository: GitHubRepository;
  matches: { term: string; source: string }[];
  readmeExcerpt: string | null;
};

const genericWords = new Set([
  "a", "an", "and", "at", "build", "candidate", "company", "create", "developer", "engineering",
  "experience", "for", "full", "graduate", "help", "in", "intern", "junior", "of", "on", "or",
  "product", "remote", "role", "senior", "software", "team", "the", "time", "to", "use", "user", "users",
  "with", "work", "working", "you", "your",
]);

function normalized(value: string): string {
  return ` ${value.toLowerCase().replace(/[^a-z0-9+#]+/g, " ").trim().replace(/\s+/g, " ")} `;
}

function containsTerm(text: string, term: string): boolean {
  return normalized(text).includes(normalized(term));
}

function readmeExcerpt(readme: string | null, terms: string[]): string | null {
  if (!readme) return null;
  const line = readme.split(/\r?\n/).map((part) => part
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^[\s#*>-]+/, "").replace(/[`*_]/g, "").trim())
    .find((part) => part.length >= 15 && part.length <= 500 && terms.some((term) => containsTerm(part, term)));
  return line ? `${line.slice(0, 200)}${line.length > 200 ? "…" : ""}` : null;
}

export function recommendProjects(job: JobForAnalysis, repositories: GitHubRepository[], limit = 4, selectedRepoIds: number[] = []): ProjectRecommendation[] {
  const requestedTerms = job.requirements.flatMap((requirement) => requirement.terms);
  const titleTerms = job.title.split(/[^a-z0-9+#]+/i).filter(Boolean);
  const terms = Array.from(new Map([...requestedTerms, ...titleTerms]
    .map((term) => term.trim())
    .filter((term) => term.length >= 2 && !genericWords.has(term.toLowerCase()))
    .map((term) => [normalized(term), term] as const)).values());

  return repositories.filter((repo) => !repo.fork && !repo.archived).flatMap((repository) => {
    const fields = [
      { source: "project name", text: repository.name.replace(/[-_]/g, " "), weight: 6 },
      { source: "description", text: repository.description ?? "", weight: 5 },
      { source: "GitHub language", text: [repository.primaryLanguage ?? "", ...Object.entries(repository.languages).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([name]) => name)].join(" "), weight: 4 },
      { source: "topic", text: repository.topics.join(" "), weight: 4 },
      { source: "README", text: repository.readme ?? "", weight: 1 },
    ];
    const matches = terms.flatMap((term) => {
      const field = fields.find((item) => containsTerm(item.text, term));
      return field ? [{ term, source: field.source, weight: field.weight }] : [];
    }).sort((a, b) => b.weight - a.weight || a.term.localeCompare(b.term));
    if (matches.length === 0 || matches.every((match) => match.source === "GitHub language")) return [];
    const score = matches.reduce((total, match) => total + match.weight, 0)
      + (selectedRepoIds.includes(repository.id) ? 4 : 0)
      + (repository.detailsStatus === "success" ? 2 : 0);
    return [{ repository, matches, readmeExcerpt: readmeExcerpt(repository.readme, matches.map((match) => match.term)), score }];
  }).sort((a, b) => b.score - a.score || b.matches.length - a.matches.length || a.repository.name.localeCompare(b.repository.name))
    .slice(0, Math.max(0, Math.min(limit, 4)))
    .map(({ repository, matches, readmeExcerpt: excerpt }) => ({
      repository,
      matches: matches.slice(0, 4).map(({ term, source }) => ({ term, source })),
      readmeExcerpt: excerpt,
    }));
}

/** A free-text role uses the same transparent shortlist as the sample job cards. */
export function recommendProjectsForRoleText(roleText: string, repositories: GitHubRepository[], limit = 4, selectedRepoIds: number[] = []): ProjectRecommendation[] {
  const terms = Array.from(new Set((roleText.match(/[a-z0-9+#]{3,}/gi) ?? [])
    .map((term) => term.toLowerCase())
    .filter((term) => !genericWords.has(term) && !/^(applicants?|applications?|apis?|are|business|can|clearly|company|data|decisions?|familiarity|good|has|have|its|knowledge|looking|more|need|needed|new|our|position|preferred|requirements?|responsibilities|skills|some|strong|technical|their|these|this|those|tools|using|was|web|were|who|will|would)$/i.test(term))))
    .slice(0, 45);
  return recommendProjects({ id: "recruiter-role", title: "Role", company: "", location: "", description: roleText, requirements: [{ quote: roleText.slice(0, 300), terms }] }, repositories, limit, selectedRepoIds);
}
