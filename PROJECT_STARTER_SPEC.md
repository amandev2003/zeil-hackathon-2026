# Generic project starter specification

**Scaffold status:** a Next.js/TypeScript candidate-home UI and exploratory Why this job? prototype are present in `frontend/`. The prototype has a documented API contract and one optional OpenAI analysis route. The broader generic wrappers, health endpoint, and optional FastAPI backend described below are not implemented.

This describes a lightweight option for the day after the challenge is understood. It is a requirements note, not an instruction to build before then. Confirm organizer rules for prebuilt assets and reusable code first.

## Preferred shape

```text
zeil-hackathon-2026/
  PLAYBOOK/                 # this preparation material
  frontend/                 # Next.js, TypeScript, Tailwind
    app/                    # one user flow and route handlers
    components/             # form, card, file picker, loading/error/result states
    lib/api.ts              # one API base path, typed request client
    lib/ai.ts               # optional server-side AI provider wrapper
    types/                  # UI-only types if needed
  backend/                  # optional minimal FastAPI only when Python helps
  shared/API_CONTRACT.md    # agree this before parallel implementation
  examples/                 # clearly labeled ordinary, edge, and failure cases
  templates/README_TEMPLATE.md
  templates/DEMO_SCRIPT.md
  .env.example              # placeholders only
  .gitignore
  README.md
```

Start with Next.js route handlers for simple workflows. Use FastAPI only when a concrete Python/ML capability makes it worth adding another server and setup path. Skip auth, a database, agents, retrieval, and other infrastructure unless the prompt requires them.

## Reusable behavior to implement later

- Generic form, card, loading indicator, actionable error panel, and result/evidence card.
- Optional small text-file upload only when the use case needs one, with type/size limits.
- One typed API client, one request/result schema, one authoritative endpoint per action, and one record ID carried end to end.
- Explicit empty, invalid-input, timeout, service-error, retry, and success states. A failed API call must not become a success-shaped fallback.
- A health route and three realistic local examples: normal, difficult/incomplete, and failure.
- Optional OpenAI text-generation and structured-output helpers behind a provider interface; add embeddings only for a real semantic matching need. Do not force a vector database.
- No challenge-specific database schema, authentication, ranking, recommendations, RAG, or agents until the challenge and chosen product justify them.

## Example contract shape

Adapt this to the selected workflow before implementation. The example is not a business rule or preselected product.

```json
{
  "id": "result_001",
  "status": "success",
  "summary": "A concise result",
  "evidence": [],
  "warnings": []
}
```

If the selected flow returns a score, rank, or recommendation, define what it means and include evidence and missing information. For consequential decisions, present decision support unless the method is explicitly validated for the proposed use. Keep deterministic checks out of the model. Validate model output against a schema before the UI displays it.

## OpenAI setup, if useful

- Keep a real key in an ignored local environment file, on the server. Commit `.env.example` with empty placeholders only.
- Decide a model the actual account can access. Include bounded timeout and explicit missing-key, provider-error, refusal, incomplete-response, and schema-validation paths.
- Do not let startup or CI make a paid API call. Unit tests should use a mock; a small live smoke test should be optional.
- Prepare one known input and honest backup: live deployment, localhost, clearly labeled preloaded demonstration, then recorded walkthrough/screenshots.
- Do not assert an embedding dimension, performance metric, fairness property, or accuracy claim without direct verification.

## Demo build order

First complete one input → useful result → evidence/error path. Then test three cases, add one memorable feature only if the core flow is reliable, improve usability, write the README, and record a concise product-first demo. The feature freeze is 3:15 pm Auckland time.
