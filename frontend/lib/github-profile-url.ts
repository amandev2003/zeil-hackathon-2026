const nonProfiles = new Set(["about", "apps", "collections", "contact", "enterprise", "events", "explore", "features", "issues", "join", "login", "marketplace", "new", "notifications", "orgs", "organizations", "pricing", "pulls", "search", "settings", "sponsors", "team", "topics"]);

/** Only auto-import a profile URL, never a repository or GitHub site page. */
export function githubProfileUrlFromCv(source: string): string | null {
  const normalized = source.replace(/github\.com\/\s+/gi, "github.com/");
  const urls = normalized.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[A-Za-z0-9-]+(?:\/[A-Za-z0-9_.-]+)?/gi) ?? [];
  for (const candidate of urls) {
    try {
      const parsed = new URL(candidate.startsWith("http") ? candidate : `https://${candidate}`);
      const parts = parsed.pathname.split("/").filter(Boolean);
      const username = parts[0];
      if (parts.length !== 1 || !username || username.length > 39 || !/^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(username) || nonProfiles.has(username.toLowerCase())) continue;
      return `https://github.com/${username}`;
    } catch { /* Ignore malformed CV text. */ }
  }
  return null;
}
