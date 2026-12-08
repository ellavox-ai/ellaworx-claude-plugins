---
type: fixed
---
{
  "ref": "main/cancel",
  "version": "1.0.0",
  "draft": false,
  "schema": {
    "kind": "predicate",
    "name": "cancel",
    "instructions": "Does the caller ask to cancel? {{message}}",
    "inputs": [
      {
        "key": "message",
        "type": "text",
        "required": true
      }
    ],
    "examples": [
      {
        "inputs": {
          "message": "stop my plan"
        },
        "expected": true
      }
    ],
    "defaults": {
      "provider": "openai"
    }
  },
  "link": "https://platform.ellaworx.ai/app/acme/decisions/schemas/main/cancel?version=1.0.0"
}
