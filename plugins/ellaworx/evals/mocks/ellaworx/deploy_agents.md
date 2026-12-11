---
type: fixed
---
{
  "dispatched": false,
  "needsConfirmation": true,
  "environment": "production",
  "scope": "full",
  "agents": [
    {
      "stableKey": "support-bot",
      "name": "Support Bot",
      "provider": "vapi",
      "hasChanges": true,
      "newDeployment": false,
      "drifted": false,
      "changes": {
        "prompt": true,
        "promptVersions": [
          {
            "promptName": "main/support",
            "newVersion": "1.5.0",
            "previousVersion": "1.4.0"
          }
        ],
        "tools": {
          "added": [],
          "removed": [],
          "modified": []
        },
        "config": true,
        "configFields": [
          "model.temperature"
        ],
        "variables": false
      },
      "warnings": [],
      "link": "https://platform.ellaworx.ai/app/acme/agents?search=support-bot"
    }
  ],
  "approvalRequired": null,
  "warnings": [
    "If production has an approval gate, the deploy waits for an approver once sent."
  ],
  "link": "https://platform.ellaworx.ai/app/acme/agents",
  "confirmToken": "MTc2NTI3NjAwMA.kq3v9b0yJ0eY2QmXcVnq8n3pWbJx1F7r5sQK0dQe4Lk",
  "confirmExpiresAt": "2026-12-09T10:15:00.000Z"
}
