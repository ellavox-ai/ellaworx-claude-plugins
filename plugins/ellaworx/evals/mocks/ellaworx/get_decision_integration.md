---
type: fixed
---
{
  "endpoint": "https://platform.ellaworx.ai/api/proxy/acme/production/decisions",
  "schemaRef": "main/cancel@^1",
  "readVersion": "1.0.0",
  "inputs": [
    {
      "key": "message",
      "type": "text",
      "required": true,
      "description": null
    }
  ],
  "decision": {
    "type": "boolean"
  },
  "auth": "X-API-Key: <key>, or Authorization: Bearer <key>",
  "request": [
    {
      "name": "schema",
      "type": "string",
      "required": true,
      "description": "registry/name@version"
    },
    {
      "name": "inputs",
      "type": "object",
      "required": true,
      "description": "The inputs by key"
    }
  ],
  "response": [
    {
      "name": "decision",
      "type": "boolean"
    },
    {
      "name": "confidence",
      "type": "number"
    }
  ],
  "errors": [
    {
      "status": 409,
      "codes": [
        "schema_governance_blocked"
      ],
      "retry": false
    },
    {
      "status": 422,
      "codes": [
        "no_compatible_provider"
      ],
      "retry": false
    },
    {
      "status": 429,
      "codes": [
        "rate_limited"
      ],
      "retry": true
    },
    {
      "status": 429,
      "codes": [
        "usage_exceeded"
      ],
      "retry": false
    },
    {
      "status": 500,
      "codes": [
        "internal_error"
      ],
      "retry": true
    },
    {
      "status": 502,
      "codes": [
        "all_providers_failed"
      ],
      "retry": true
    },
    {
      "status": 502,
      "codes": [
        "cancelled"
      ],
      "retry": false
    },
    {
      "status": 503,
      "codes": [
        "internal_error"
      ],
      "retry": true
    }
  ],
  "snippets": [
    {
      "language": "typescript",
      "code": "await fetch(url, { method: 'POST', headers: { 'X-API-Key': process.env.ELLAWORX_API_KEY ?? '' }, body })"
    }
  ],
  "envVars": [
    {
      "name": "ELLAWORX_API_KEY",
      "description": "The app's key",
      "default": null
    },
    {
      "name": "ELLAWORX_BASE_URL",
      "description": "The deployment",
      "default": "https://platform.ellaworx.ai"
    }
  ],
  "apiKeys": {
    "link": "https://platform.ellaworx.ai/app/settings/api-keys",
    "note": "Create a key with Run decisions (decisions:run) only; read access comes with it."
  },
  "warnings": []
}
