---
type: fixed
---
{
  "providers": [
    {
      "id": "p-openai",
      "name": "openai",
      "type": "openai",
      "configured": true,
      "models": [
        "gpt-6-luna"
      ],
      "defaultModel": "gpt-6-luna",
      "decisionCapabilities": {
        "kinds": [
          "predicate",
          "choice",
          "score"
        ],
        "multiSelect": true,
        "maxOptions": 255,
        "maxScaleLevels": 10,
        "examples": true
      }
    },
    {
      "id": "p-jev",
      "name": "jev",
      "type": "jev",
      "configured": true,
      "models": [
        "jev-latest"
      ],
      "defaultModel": "jev-latest",
      "decisionCapabilities": {
        "kinds": [
          "predicate",
          "choice",
          "score"
        ],
        "multiSelect": true,
        "maxOptions": 255,
        "maxScaleLevels": 10,
        "examples": true
      }
    }
  ],
  "settingsLink": "https://platform.ellaworx.ai/app/acme/settings/llm-providers"
}
