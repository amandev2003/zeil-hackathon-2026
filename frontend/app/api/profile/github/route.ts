import { extractGitHub, GitHubFailure } from "../../../../lib/github";
import type { ApiError } from "../../../../types/candidate";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const id = crypto.randomUUID();
  let body: unknown;
  try { body = await request.json(); }
  catch { return Response.json({ id, status: "error", code: "invalid_json", message: "Could not read the GitHub profile URL." } satisfies ApiError, { status: 400 }); }
  const profileUrl = body && typeof body === "object" ? (body as { profileUrl?: unknown }).profileUrl : null;
  const suppliedProfileId = body && typeof body === "object" ? (body as { profileId?: unknown }).profileId : null;
  const profileId = typeof suppliedProfileId === "string" && suppliedProfileId.length <= 80 && suppliedProfileId.length > 0 ? suppliedProfileId : id;
  if (typeof profileUrl !== "string" || profileUrl.length > 200) return Response.json({ id, status: "error", code: "invalid_url", message: "Enter a GitHub profile URL." } satisfies ApiError, { status: 400 });
  try { return Response.json(await extractGitHub(profileUrl, id, profileId)); }
  catch (error) {
    const failure = error instanceof GitHubFailure ? error : new GitHubFailure("github_error", "GitHub extraction failed. Please try again.", 502);
    return Response.json({ id, status: "error", code: failure.code, message: failure.message } satisfies ApiError, { status: failure.status });
  }
}
