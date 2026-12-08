---
type: fixed
---
{
  "totals": {
    "volume": 1000,
    "errors": 120,
    "errorRate": 0.12,
    "fallbacks": 90,
    "fallbackRate": 0.09,
    "latencyP50Ms": 400,
    "latencyP95Ms": 4900,
    "costUsd": 0.2,
    "costRows": 880,
    "avgConfidence": 0.86
  },
  "series": [
    {
      "bucket": "2026-12-01T00:00:00Z",
      "volume": 500,
      "errors": 4,
      "fallbacks": 2,
      "latencyP50Ms": 380,
      "latencyP95Ms": 700,
      "costUsd": 0.1
    },
    {
      "bucket": "2026-12-02T00:00:00Z",
      "volume": 500,
      "errors": 116,
      "fallbacks": 88,
      "latencyP50Ms": 900,
      "latencyP95Ms": 4900,
      "costUsd": 0.1
    }
  ],
  "distribution": [
    {
      "isAdhoc": false,
      "schemaRegistry": "main",
      "schemaName": "cancel",
      "schemaVersion": "1.0.0",
      "value": true,
      "count": 220
    }
  ],
  "distributionTruncated": false,
  "link": "https://platform.ellaworx.ai/app/acme/observability/statistics?view=decisions"
}
