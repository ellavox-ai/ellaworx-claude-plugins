#!/usr/bin/env bash
set -euo pipefail
mkdir -p src test
cat > package.json <<'JSON'
{
  "name": "sample-app",
  "private": true,
  "type": "module",
  "scripts": { "test": "node --experimental-strip-types --test test/*.test.ts" }
}
JSON
printf '# Copy to .env\n' > .env.example
printf 'export const appName = "sample-app";\n' > src/index.ts
