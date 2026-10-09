# Optional AI implementation notes

There is no API wrapper or app in this knowledge handoff. Use these notes only if the selected challenge has a meaningful AI need and the organizers permit the required API/tool.

OpenAI is one option, not a goal. Keep a provider interface and call it only from server code. A later implementation may use the Responses API for ordinary text or Zod-backed Structured Outputs; validate the returned data before using it. Handle missing configuration, timeout, refusal, truncation/incomplete responses, and provider errors explicitly. Do not turn errors into a fake successful result. For current structured-output behavior, refer to [OpenAI's Structured Outputs guide](https://developers.openai.com/api/docs/guides/structured-outputs?api-mode=responses).

Keep real keys in a local ignored environment file, never browser code, `NEXT_PUBLIC_` variables, committed examples, logs, screen recordings, or screenshots. CI, app startup, and offline tests should not need a key or make paid requests. Make any live smoke check a deliberate command with a small generic input.

Choose embeddings only when semantic similarity is useful, and check account access, model limits, dimensions, cost, and latency at implementation time. A vector database is optional. Introduce document retrieval only when answers must be grounded in supplied material. Never add fine-tuning or agent workflows merely to demonstrate a technique.
