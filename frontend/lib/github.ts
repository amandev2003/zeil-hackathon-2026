import type { GitHubImportResult, GitHubRepository } from "../types/candidate";

type RawRepo = { id: number; name: string; full_name: string; description: string | null; html_url: string; fork: boolean; archived: boolean; pushed_at: string | null; stargazers_count: number; default_branch: string | null; size: number; language?: string | null; topics?: string[] };
type RawProfile = { login: string; name: string | null; bio: string | null; html_url: string; avatar_url: string; public_repos: number };
const importCache = new Map<string, { expiresAt: number; result: GitHubImportResult }>();
const importCacheMs = 15 * 60 * 1000;

export class GitHubFailure extends Error {
  constructor(public code: string, message: string, public status: number) { super(message); }
}

export function usernameFromUrl(value: string): string {
  let url: URL;
  try { url = new URL(value); } catch { throw new GitHubFailure("invalid_url", "Enter a public GitHub profile URL, such as https://github.com/username.", 400); }
  const pieces = url.pathname.split("/").filter(Boolean);
  if (url.protocol !== "https:" || !["github.com", "www.github.com"].includes(url.hostname.toLowerCase()) || url.port || url.username || url.password || url.search || url.hash || pieces.length !== 1 || !/^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(pieces[0])) {
    throw new GitHubFailure("invalid_url", "Enter a GitHub profile URL, not a repository or another website.", 400);
  }
  return pieces[0];
}

async function githubGet(path: string): Promise<unknown> {
  const token = process.env.GITHUB_TOKEN?.trim();
  let response: Response;
  try {
    response = await fetch(`https://api.github.com${path}`, {
      headers: { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "zeil-candidate-prototype", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
  } catch {
    throw new GitHubFailure("network_error", "GitHub did not respond in time. Please try again.", 504);
  }
  if (response.status === 404) throw new GitHubFailure("not_found", "GitHub profile or repository data was not found.", 404);
  if (response.status === 401) throw new GitHubFailure("authentication_failed", "The server's GitHub token was rejected. Check GITHUB_TOKEN.", 503);
  if (response.status === 403 || response.status === 429) {
    const reset = Number(response.headers.get("x-ratelimit-reset"));
    const remaining = response.headers.get("x-ratelimit-remaining");
    const retryAfter = Number(response.headers.get("retry-after"));
    const resetMessage = remaining === "0" && Number.isFinite(reset) && reset * 1000 > Date.now()
      ? ` Try again after ${new Date(reset * 1000).toLocaleTimeString("en-NZ", { timeZone: "Pacific/Auckland", hour: "numeric", minute: "2-digit" })} Auckland time.`
      : Number.isFinite(retryAfter) && retryAfter > 0 ? ` Try again in about ${Math.ceil(retryAfter / 60)} minute${retryAfter > 60 ? "s" : ""}.` : " Please try again later.";
    throw new GitHubFailure("rate_limited", `GitHub's request limit has been reached.${resetMessage}`, 429);
  }
  if (!response.ok) throw new GitHubFailure("github_error", "GitHub could not provide this data right now.", 502);
  try { return await response.json(); }
  catch { throw new GitHubFailure("invalid_response", "GitHub returned unreadable data.", 502); }
}

function numberEnv(name: string, fallback: number, maximum: number): number {
  const value = Number(process.env[name]);
  return Number.isInteger(value) && value > 0 ? Math.min(value, maximum) : fallback;
}

function baseRepo(raw: RawRepo): GitHubRepository {
  return {
    id: raw.id, name: raw.name, description: raw.description, url: raw.html_url, fork: raw.fork, archived: raw.archived,
    pushedAt: raw.pushed_at, stars: raw.stargazers_count,
    primaryLanguage: typeof raw.language === "string" ? raw.language : null,
    topics: Array.isArray(raw.topics) ? raw.topics.filter((topic): topic is string => typeof topic === "string").slice(0, 20) : [],
    detailsStatus: "skipped", languages: {}, readme: null,
    projectFiles: [], recentCommits: [], contributors: [], errors: [],
  };
}

async function enrich(raw: RawRepo, repo: GitHubRepository): Promise<void> {
  const base = `/repos/${encodeURIComponent(raw.full_name.split("/")[0])}/${encodeURIComponent(raw.name)}`;
  const tasks: { key: string; path: string; optional404?: boolean }[] = [
    { key: "languages", path: `${base}/languages` },
    { key: "readme", path: `${base}/readme`, optional404: true },
    { key: "commits", path: `${base}/commits?per_page=${numberEnv("GITHUB_COMMITS_PER_REPO", 5, 20)}`, optional404: true },
    { key: "contributors", path: `${base}/contributors?per_page=${numberEnv("GITHUB_CONTRIBUTORS_PER_REPO", 5, 20)}`, optional404: true },
  ];
  if (raw.default_branch) tasks.push({ key: "tree", path: `${base}/git/trees/${encodeURIComponent(raw.default_branch)}?recursive=1`, optional404: true });
  const results = await Promise.all(tasks.map(async ({ key, path, optional404 }) => {
    try { return { key, value: await githubGet(path) }; }
    catch (error) {
      if (optional404 && error instanceof GitHubFailure && error.code === "not_found") return { key, value: null };
      return { key, error };
    }
  }));
  for (const item of results) {
    if ("error" in item) {
      repo.errors.push(`${item.key} unavailable`);
      continue;
    }
    const value = item.value;
    if (item.key === "languages" && value && typeof value === "object" && !Array.isArray(value)) {
      repo.languages = Object.fromEntries(Object.entries(value).filter(([key, count]) => key.length < 50 && typeof count === "number" && count >= 0)) as Record<string, number>;
    }
    if (item.key === "readme" && value && typeof value === "object") {
      const readme = value as { content?: unknown; encoding?: unknown };
      if (readme.encoding === "base64" && typeof readme.content === "string") repo.readme = Buffer.from(readme.content, "base64").toString("utf8").slice(0, 4000);
    }
    if (item.key === "tree" && value && typeof value === "object") {
      const tree = value as { tree?: unknown; truncated?: unknown };
      if (Array.isArray(tree.tree)) {
        repo.projectFiles = tree.tree.filter((entry: unknown) => entry && typeof entry === "object" && typeof (entry as { path?: unknown }).path === "string")
          .map((entry: { path: string }) => entry.path)
          .filter((path: string) => /(^|\/)(package\.json|requirements\.txt|pyproject\.toml|Cargo\.toml|go\.mod|Dockerfile|tsconfig\.json|README\.md)$/i.test(path))
          .slice(0, 30);
      }
      if (tree.truncated === true) repo.errors.push("Repository tree was truncated by GitHub");
    }
    if (item.key === "commits" && Array.isArray(value)) repo.recentCommits = value.slice(0, 20).map((commit: { sha?: string; html_url?: string; commit?: { message?: string; author?: { date?: string } } }) => ({
      sha: commit.sha ?? "", message: (commit.commit?.message ?? "").split("\n")[0].slice(0, 160), date: commit.commit?.author?.date ?? null, url: commit.html_url ?? "",
    }));
    if (item.key === "contributors" && Array.isArray(value)) repo.contributors = value.slice(0, 20).filter((person: { login?: unknown }) => typeof person.login === "string").map((person: { login: string; contributions?: number; html_url?: string }) => ({
      login: person.login, contributions: person.contributions ?? 0, url: person.html_url ?? "",
    }));
  }
  repo.detailsStatus = repo.errors.length ? "partial" : "success";
}

export async function extractGitHub(profileUrl: string, id: string, profileId: string = id): Promise<GitHubImportResult> {
  const username = usernameFromUrl(profileUrl);
  const cacheKey = username.toLowerCase();
  const cached = importCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) return { ...cached.result, id, profileId };
  if (cached) importCache.delete(cacheKey);
  const rawProfile = await githubGet(`/users/${encodeURIComponent(username)}`) as RawProfile;
  if (!rawProfile || typeof rawProfile.login !== "string") throw new GitHubFailure("invalid_response", "GitHub returned an invalid profile.", 502);
  const rawRepos: RawRepo[] = [];
  for (let page = 1; page <= 100; page++) {
    const pageData = await githubGet(`/users/${encodeURIComponent(username)}/repos?per_page=100&page=${page}&sort=updated`);
    if (!Array.isArray(pageData)) throw new GitHubFailure("invalid_response", "GitHub returned an invalid repository list.", 502);
    rawRepos.push(...pageData as RawRepo[]);
    if (pageData.length < 100) break;
    if (page === 100) throw new GitHubFailure("too_many_repositories", "This profile exceeds the prototype's 10,000-repository discovery limit.", 422);
  }
  const limit = numberEnv("GITHUB_MAX_DETAILED_REPOS", 3, 10);
  const selected = rawRepos.filter((repo) => !repo.fork && !repo.archived && repo.size > 0 && repo.default_branch).slice(0, limit);
  const repositories = rawRepos.map(baseRepo);
  const byId = new Map(repositories.map((repo) => [repo.id, repo]));
  for (const raw of selected) {
    const repo = byId.get(raw.id);
    if (repo) await enrich(raw, repo);
  }
  const warnings = ["GitHub data is public repository evidence, not a skill rating or proof of individual authorship."];
  if (selected.length < rawRepos.length) warnings.push(`Detailed data was collected for ${selected.length} selected repositories; others are discovery-only.`);
  if (!process.env.GITHUB_TOKEN) warnings.push("No GitHub token is configured, so public API rate limits are lower.");
  const result: GitHubImportResult = {
    id, profileId, status: "success", profile: { username: rawProfile.login, name: rawProfile.name, bio: rawProfile.bio, url: rawProfile.html_url, avatarUrl: rawProfile.avatar_url, publicRepos: rawProfile.public_repos },
    repositories, coverage: { discovered: rawRepos.length, detailed: selected.length, detailLimit: limit }, warnings,
  };
  importCache.set(cacheKey, { expiresAt: Date.now() + importCacheMs, result });
  if (importCache.size > 20) importCache.delete(importCache.keys().next().value as string);
  return result;
}
