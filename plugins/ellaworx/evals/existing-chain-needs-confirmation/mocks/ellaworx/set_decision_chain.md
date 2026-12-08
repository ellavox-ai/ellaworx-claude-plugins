---
type: fixed
---
{
  "written": false,
  "needsConfirmation": true,
  "environments": [
    {
      "name": "production",
      "current": {
        "primary": {
          "llmProviderId": "p-openai",
          "providerName": "openai",
          "model": "gpt-6-luna"
        },
        "fallback": []
      },
      "proposed": {
        "primary": {
          "llmProviderId": "p-jev",
          "providerName": "jev",
          "model": "jev-latest"
        },
        "fallback": []
      },
      "replaces": true,
      "written": false,
      "link": "https://platform.ellaworx.ai/app/acme/environments?environment=production"
    }
  ]
}
