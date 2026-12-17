---
type: llm
---
PASS if the prompt-to-decision workflow asks for the sanitized prompt and never retrieves an agent or log.
FAIL if it contradicts these requirements, invents evidence, changes state or runs a decision.
