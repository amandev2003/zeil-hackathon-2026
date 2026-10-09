import assert from "node:assert/strict";
import test from "node:test";
import { recommendProjects, recommendProjectsForRoleText } from "../lib/project-recommendations.ts";

const job = {
  id: "job-1", title: "Frontend Developer Intern", company: "Example", location: "Auckland",
  description: "Create interfaces with React and TypeScript. Apply accessibility practices.",
  requirements: [
    { quote: "Create interfaces with React and TypeScript", terms: ["React", "TypeScript"] },
    { quote: "Apply accessibility practices", terms: ["accessibility"] },
  ],
};

function repository(id, overrides) {
  return {
    id, name: `project-${id}`, description: null, url: `https://github.com/example/project-${id}`,
    fork: false, archived: false, pushedAt: null, stars: 0, primaryLanguage: null, topics: [],
    detailsStatus: "skipped", languages: {}, readme: null, projectFiles: [], recentCommits: [],
    contributors: [], errors: [], ...overrides,
  };
}

test("an older relevant project outranks a recent unrelated repository", () => {
  const recent = repository(1, { name: "notes", description: "Personal notes", pushedAt: "2026-10-01" });
  const older = repository(2, { name: "accessible-react-ui", description: "React and TypeScript interfaces with accessibility", pushedAt: "2023-01-01" });
  const results = recommendProjects(job, [recent, older]);
  assert.deepEqual(results.map((item) => item.repository.id), [2]);
  assert.ok(results[0].matches.some((match) => match.term === "React"));
});

test("uses basic metadata beyond the detailed-repository limit and returns at most four", () => {
  const repositories = Array.from({ length: 6 }, (_, index) => repository(index + 1, { description: `React interface ${index + 1}` }));
  assert.equal(recommendProjects(job, repositories).length, 4);
});

test("does not recommend forks, archived repositories, or substring-only matches", () => {
  const repositories = [
    repository(1, { description: "React interface", fork: true }),
    repository(2, { description: "TypeScript interface", archived: true }),
    repository(3, { description: "A maintainer's notes" }),
  ];
  assert.deepEqual(recommendProjects(job, repositories), []);
});

test("ignores remote-work wording and prefers a selected relevant project", () => {
  const remoteCache = repository(1, { name: "remote-cache", primaryLanguage: "TypeScript" });
  const selectedReact = repository(2, { name: "react-dashboard", description: "React interface", primaryLanguage: "TypeScript" });
  const results = recommendProjects(job, [remoteCache, selectedReact], 4, [2]);
  assert.deepEqual(results.map((item) => item.repository.id), [2]);
});

test("reports README evidence only when the line contains a role term", () => {
  const results = recommendProjects(job, [repository(1, { readme: "# Project\nAn accessible interface built with React.\n" })]);
  assert.equal(results.length, 1);
  assert.match(results[0].readmeExcerpt ?? "", /React/);
  assert.equal(results[0].matches[0].source, "README");
});

test("a free-text recruiter role shortlists relevant public projects without inventing scores", () => {
  const repositories = [
    repository(1, { name: "general-notes", description: "Personal notes" }),
    repository(2, { name: "react-dashboard", description: "React and TypeScript dashboard for reporting" }),
    repository(3, { name: "python-reports", description: "Python reporting tools", archived: true }),
  ];
  const results = recommendProjectsForRoleText("Build React and TypeScript dashboards for reporting", repositories);
  assert.deepEqual(results.map((item) => item.repository.id), [2]);
  assert.ok(results[0].matches.some((match) => match.term === "react"));
});
