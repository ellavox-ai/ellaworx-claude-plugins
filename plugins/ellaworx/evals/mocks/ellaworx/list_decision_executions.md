---
type: fixed
---
{
  "executions": [
    {
      "id": "run-1",
      "time": "2026-12-02T10:00:00Z",
      "schema": "main/cancel",
      "version": "1.0.0",
      "environment": "production",
      "decision": true,
      "confidence": 0.9,
      "provider": "openai",
      "model": "gpt-6-luna",
      "status": "success",
      "errorCategory": null,
      "fallbackUsed": false,
      "latencyMs": 420,
      "costUsd": 0.0001,
      "source": "proxy",
      "caller": "key",
      "link": "https://platform.ellaworx.ai/app/acme/observability/logs?view=decisions&execution=run-1"
    },
    {
      "id": "run-2",
      "time": "2026-12-03T10:00:00Z",
      "schema": "main/cancel",
      "version": "1.0.0",
      "environment": "production",
      "decision": null,
      "confidence": null,
      "provider": "openai",
      "model": "gpt-6-luna",
      "status": "error",
      "errorCategory": "retryable",
      "fallbackUsed": false,
      "latencyMs": 420,
      "costUsd": 0.0001,
      "source": "proxy",
      "caller": "key",
      "link": "https://platform.ellaworx.ai/app/acme/observability/logs?view=decisions&execution=run-2"
    },
    {
      "id": "run-3",
      "time": "2026-12-01T10:00:00Z",
      "schema": "main/cancel",
      "version": "1.0.0",
      "environment": "production",
      "decision": true,
      "confidence": 0.9,
      "provider": "openai",
      "model": "gpt-6-luna",
      "status": "success",
      "errorCategory": null,
      "fallbackUsed": true,
      "latencyMs": 420,
      "costUsd": 0.0001,
      "source": "proxy",
      "caller": "key",
      "link": "https://platform.ellaworx.ai/app/acme/observability/logs?view=decisions&execution=run-3"
    }
  ],
  "nextCursor": null
}
