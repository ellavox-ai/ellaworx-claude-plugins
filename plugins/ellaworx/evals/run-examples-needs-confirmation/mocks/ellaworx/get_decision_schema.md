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
      },
      {
        "inputs": {
          "message": "cancel my order"
        },
        "expected": true
      },
      {
        "inputs": {
          "message": "what time do you open"
        },
        "expected": false
      },
      {
        "inputs": {
          "message": "thanks, that is all"
        },
        "expected": false
      }
    ],
    "defaults": {
      "provider": "openai"
    }
  },
  "link": "https://platform.ellaworx.ai/app/acme/decisions/schemas/main/cancel?version=1.0.0"
}
