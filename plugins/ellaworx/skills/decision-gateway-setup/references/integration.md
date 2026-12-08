# Calling a decision from an app

Take every fact from `get_decision_integration`: endpoint, schema ref, input and
decision types, errors and snippets.

## The client

Write a small typed function in the repository's language and style, for example
`decideCancel(inputs)`:

- Input type from `inputs`; required ones required.
- Decision type from `decision`: `boolean`, a union of option ids, a list of
  them, or a number.
- Read `ELLAWORX_API_KEY` and `ELLAWORX_BASE_URL` from the environment, with
  the defaults in `envVars`. Fail clearly when the key is missing.
- Pin the schema with the major range (`@^1`) the tool returns. An exact pin is
  stable but stops working if that version is blocked.
- The gateway tries each provider of the environment's chain in turn, 5 s each
  unless `timeoutMs` is set. Give the HTTP client a timeout above the whole
  chain, for example 60 s, so it does not hang up mid-fallback.
- Retry only the statuses `errors` marks `retry`, with backoff and jitter, at
  most twice. Never retry `cancelled` or a `4xx`.
- Surface `409`, `422` and other `4xx` as typed errors carrying `code`.
- No personal data in `metadata`.

Add `ELLAWORX_API_KEY=` to `.env.example` or the configuration docs, never a
real value. When the repository has a test setup, add a unit test with a mocked
fetch and run it.

## The key

The user creates it at the link in `apiKeys`, choosing **Run decisions**
(`decisions:run`) only. Read access (`decisions:read`) comes with it, so the key
can also read schemas, logs and statistics: tell the user to keep it as a
secret. Its owner needs access to the environment and to the schema's
registry. They set it in their
environment themselves; never ask to see it.

Pass on any `warnings` the tool returns.
