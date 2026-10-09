import assert from "node:assert/strict";
import test from "node:test";
import { buildAiAnalysis } from "../lib/why-this-job-ai.ts";

const input = {
  jobId: "example-role",
  jobText: "Build Python tools. Write automated tests. Deploy with Docker.",
  profileText: "Built Python\ntools for research.\nWorked with a small team.",
  requirements: [
    { quote: "Build Python tools", terms: ["Python"] },
    { quote: "Write automated tests", terms: ["tests"] },
    { quote: "Deploy with Docker", terms: ["Docker"] },
  ],
  mode: "ai",
};

test("maps requirement IDs to trusted job wording and locates evidence across line breaks", () => {
  const result = buildAiAnalysis(input, { assessments: [
    { requirementId: "r1", profileQuote: "Built Python tools for research.", explanation: "The profile describes Python work." },
    { requirementId: "r2", profileQuote: "", explanation: "No test-writing example was provided." },
    { requirementId: "r3", profileQuote: "", explanation: "No Docker deployment example was provided." },
  ] }, "result-1");

  assert.equal(result?.strengths.length, 1);
  assert.equal(result?.strengths[0].jobQuote, "Build Python tools");
  assert.equal(result?.strengths[0].profileQuote, "Built Python\ntools for research.");
  assert.deepEqual(result?.unverified.map((item) => item.jobQuote), ["Write automated tests", "Deploy with Docker"]);
});

test("does not display invented evidence and fills omitted requirements as unverified", () => {
  const result = buildAiAnalysis(input, { assessments: [
    { requirementId: "r1", profileQuote: "Built five Python production systems.", explanation: "Python work." },
  ] }, "result-2");

  assert.equal(result?.strengths.length, 0);
  assert.equal(result?.unverified.length, 3);
  assert.match(result?.unverified[0].explanation ?? "", /could not be verified/);
});

test("rejects a response with no usable requirement IDs", () => {
  assert.equal(buildAiAnalysis(input, { assessments: [{ requirementId: "unknown", profileQuote: "", explanation: "No evidence." }] }, "result-3"), null);
});
