---
type: fixed
---
{
  "jobId": "job-7",
  "action": "deploy",
  "environmentName": "production",
  "status": "pending_approval",
  "done": false,
  "agents": [
    {
      "stableKey": "support-bot",
      "result": "pending",
      "error": null
    }
  ],
  "approvals": {
    "mode": "any_of",
    "approvers": [
      {
        "name": "Dana Lee",
        "emailMasked": "d***@acme.com",
        "status": "pending"
      }
    ],
    "approved": 0,
    "denied": 0,
    "pending": 1
  },
  "errorMessage": null,
  "log": [],
  "createdAt": "2026-12-09T10:00:00.000Z",
  "updatedAt": "2026-12-09T10:00:00.000Z",
  "link": "https://platform.ellaworx.ai/app/acme/agents?pendingJobId=job-7&environment=env-prod"
}
