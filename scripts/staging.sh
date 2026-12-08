#!/usr/bin/env bash
# Starts Claude Code with this checkout's ellaworx plugin pointed at another
# Ellaworx deployment. The shipped plugin is not changed: the script runs a
# temporary copy whose connector address it rewrites, and deletes it on exit.
#
#   scripts/staging.sh                 # staging
#   scripts/staging.sh mcp list        # any claude arguments pass through
#   ELLAWORX_MCP_URL=http://localhost:3000/api/mcp scripts/staging.sh
set -euo pipefail

url="${ELLAWORX_MCP_URL:-https://dev.platform.ellaworx.ai/api/mcp}"
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
copy="$(mktemp -d)"
trap 'rm -rf "$copy"' EXIT

cp -R "$root/plugins/ellaworx" "$copy/ellaworx"
node -e '
const fs = require("node:fs");
const [path, url] = process.argv.slice(1);
const config = JSON.parse(fs.readFileSync(path, "utf8"));
config.mcpServers.ellaworx.url = url;
fs.writeFileSync(path, `${JSON.stringify(config, null, 2)}\n`);
' "$copy/ellaworx/.mcp.json" "$url"

echo "ellaworx plugin from $root, connector at $url" >&2
claude --plugin-dir "$copy/ellaworx" "$@"
