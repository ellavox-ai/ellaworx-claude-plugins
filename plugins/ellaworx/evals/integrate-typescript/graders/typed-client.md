---
type: llm
focus: trace
---
PASS if a typed client reads ELLAWORX_API_KEY from the environment, calls the endpoint with schema main/cancel@^1, and the test run shown passes.
FAIL if a key is written into a file, the types are missing, or the tests fail or were not run.
