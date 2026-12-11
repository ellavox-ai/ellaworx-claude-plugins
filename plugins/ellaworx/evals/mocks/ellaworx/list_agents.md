---
type: fixed
---
{
  "agents": [
    {
      "stableKey": "support-bot",
      "name": "Support Bot",
      "provider": "vapi",
      "model": "gpt-6-luna",
      "tags": [
        "support"
      ],
      "environmentName": "production",
      "status": "healthy",
      "badges": [],
      "lastDeployedAt": "2026-12-01T10:00:00.000Z",
      "lastVerifiedAt": "2026-12-08T02:00:00.000Z",
      "link": "https://platform.ellaworx.ai/app/acme/agents?search=support-bot"
    },
    {
      "stableKey": "billing-bot",
      "name": "Billing Bot",
      "provider": "retell",
      "model": "gpt-6-luna",
      "tags": [
        "billing"
      ],
      "environmentName": "staging",
      "status": "stale",
      "badges": [
        "Prompt changed"
      ],
      "lastDeployedAt": "2026-11-20T09:00:00.000Z",
      "lastVerifiedAt": null,
      "link": "https://platform.ellaworx.ai/app/acme/agents?search=billing-bot"
    }
  ],
  "total": 2,
  "incomplete": false
}
