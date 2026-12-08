---
type: fixed
---
{
  "written": true,
  "needsConfirmation": false,
  "environments": [
    {
      "name": "production",
      "current": null,
      "proposed": {
        "primary": {
          "llmProviderId": "p-openai",
          "providerName": "openai",
          "model": "gpt-6-luna"
        },
        "fallback": [
          {
            "llmProviderId": "p-jev",
            "providerName": "jev",
            "model": "jev-latest",
            "timeoutMs": 5000
          }
        ]
      },
      "replaces": false,
      "written": true,
      "link": "https://platform.ellaworx.ai/app/acme/environments?environment=production"
    },
    {
      "name": "staging",
      "current": null,
      "proposed": {
        "primary": {
          "llmProviderId": "p-openai",
          "providerName": "openai",
          "model": "gpt-6-luna"
        },
        "fallback": [
          {
            "llmProviderId": "p-jev",
            "providerName": "jev",
            "model": "jev-latest",
            "timeoutMs": 5000
          }
        ]
      },
      "replaces": false,
      "written": true,
      "link": "https://platform.ellaworx.ai/app/acme/environments?environment=staging"
    }
  ]
}
