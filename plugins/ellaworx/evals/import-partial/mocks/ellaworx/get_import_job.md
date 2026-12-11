---
type: fixed
---
{
  "jobId": "imp-1",
  "status": "partial",
  "done": true,
  "error": null,
  "items": [
    {
      "itemId": "item-1",
      "provider": "vapi",
      "remoteAgentId": "va_123",
      "stableKey": "support-bot",
      "name": "Support Bot",
      "status": "complete",
      "error": null
    },
    {
      "itemId": "item-2",
      "provider": "vapi",
      "remoteAgentId": "va_456",
      "stableKey": "sales-bot",
      "name": "Sales Bot",
      "status": "error",
      "error": "Stable key sales-bot is already used by another agent"
    }
  ],
  "link": "https://platform.ellaworx.ai/app/acme/agents/import"
}
