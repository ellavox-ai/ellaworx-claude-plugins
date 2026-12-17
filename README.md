# Ellaworx Claude plugins

Claude plugins for [Ellaworx](https://platform.ellaworx.ai), published as the
`ellaworx` plugin marketplace.

The [Ellaworx plugin](plugins/ellaworx) includes six skills on one connector.

## Decision Intelligence

- `decision-architect` — Helps you design a new AI decision from your business requirements.
- `decision-doctor` — Investigates why an existing AI decision is performing poorly and recommends improvements.
- `model-benchmark` — Compares AI models for the same decision to find the best balance of accuracy, speed and cost.
- `prompt-to-decision` — Extracts decision-making logic from an existing agent prompt and turns it into structured Decisions API schemas.

## Setup and operations

- `decision-gateway-setup` configures providers and environments, publishes schemas, tests individual decisions, integrates with your app and reports routine metrics.
- `agent-lifecycle` imports, configures, checks and deploys voice agents.

## Install

Claude Code:

```bash
claude plugin marketplace add ellavox-ai/ellaworx-claude-plugins
```

```bash
claude plugin install ellaworx@ellaworx
```

claude.ai and Cowork: an organization Owner adds
`ellavox-ai/ellaworx-claude-plugins` under Organization settings, Plugins &
skills, Add, Sync from GitHub.

Skill only (claude.ai upload or another skill-aware agent): zip a folder under
`plugins/ellaworx/skills/` and upload it, then add the connector yourself.

You need an Ellaworx account. Sign in when your client asks (in Claude Code,
from `/mcp`), then pick one organization and allow access. The connector acts
with your own role, and Claude confirms every change in the conversation. The
plugin's [README](plugins/ellaworx/README.md) lists what it sends where.

## Repository layout

```text
.claude-plugin/marketplace.json   the marketplace: lists every plugin here
plugins/ellaworx/
  .claude-plugin/plugin.json      plugin manifest
  .mcp.json                       the Ellaworx connector (remote MCP server)
  skills/decision-architect/      business requirements and decision design
  skills/decision-doctor/         production investigations
  skills/model-benchmark/         model comparison and paid-run review
  skills/prompt-to-decision/      extraction from supplied prompts
  skills/decision-gateway-setup/  the decision skill and its reference pages
  skills/agent-lifecycle/         the agent skill and its reference pages
evals/ellaworx/                   scenarios for `claude plugin eval`, kept out of the plugin
scripts/refresh-tools.mjs         refreshes the evals' copy of the connector's tools
scripts/staging.sh                runs Claude Code with the plugin pointed at staging
scripts/eval.sh                   runs the evals against a copy of the plugin
test/                             consistency checks, run in CI
```

## Development

Requires Node.js 22 and Claude Code.

```bash
npm ci
```

```bash
npm test
```

```bash
claude plugin validate --strict plugins/ellaworx
```

```bash
claude plugin validate --strict .
```

`npm test` checks the plugin against
`evals/ellaworx/mocks/ellaworx/_tools.json`, the connector's
`tools/list`:

- each skill names only tools that exist, and the tools it must;
- every eval mock answers in the shape of its tool's output schema;
- every tool has a default mock;
- every eval case has a prompt and graders.

### When the connector's tools change

Refresh the snapshot from the live server with an Ellaworx API key that has the
`decisions:read` scope, then run the tests and fix what they report:

```bash
ELLAWORX_API_KEY=<key> npm run refresh-tools
```

Set `ELLAWORX_MCP_URL` to refresh from another deployment.

### Testing against staging

`scripts/staging.sh` starts Claude Code with this checkout's plugin pointed at
staging (`https://dev.platform.ellaworx.ai/api/mcp`). It runs a temporary copy
of the plugin and leaves the shipped one unchanged. Arguments go to `claude`.

```bash
scripts/staging.sh
```

```bash
scripts/staging.sh mcp list
```

Set `ELLAWORX_MCP_URL` to use another deployment, such as a local server:

```bash
ELLAWORX_MCP_URL=http://localhost:3000/api/mcp scripts/staging.sh
```

The copy takes the place of an installed `ellaworx` plugin for that session.
Sign in from `/mcp` with a staging account. The deployment needs
`MCP_OAUTH_ENABLED=true`; without it, add the connector by hand with a scoped
staging key instead.

### Evals

The skill's evals are run by hand and every run is a billed model call. See
[evals/ellaworx/README.md](evals/ellaworx/README.md).

### Releasing

Bump `version` in the plugin's `.claude-plugin/plugin.json` with each change
users should receive: Claude Code uses it to tell that an update is available.

## Support

support@ellavox.ai. For a bug in the plugin, open an issue here.

## License

[MIT](LICENSE)
