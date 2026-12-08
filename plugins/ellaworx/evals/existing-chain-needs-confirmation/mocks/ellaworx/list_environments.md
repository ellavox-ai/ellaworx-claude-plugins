---
type: fixed
---
{
  "environments": [
    {
      "id": "env-production",
      "name": "production",
      "chain": {
        "primary": {
          "llmProviderId": "p-openai",
          "providerName": "openai",
          "model": "gpt-6-luna"
        },
        "fallback": []
      },
      "invalid": false
    }
  ],
  "link": "https://platform.ellaworx.ai/app/acme/environments"
}
