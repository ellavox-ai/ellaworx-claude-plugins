# Ellaworx plugins

> [!IMPORTANT]
> **`ellavox-ai/ellaworx-plugins` is a read-only mirror. Pull requests and issues
> are not accepted there.** Open them in
> [`ellavox-ai/ellaworx-claude-plugins`](https://github.com/ellavox-ai/ellaworx-claude-plugins),
> where development happens. The mirror updates itself from that repository's
> `main` branch.

Claude and Grok Build plugins for [Ellaworx](https://platform.ellaworx.ai),
published as the `ellaworx` plugin marketplace. Both clients install the same
plugin folder.

| Plugin | What it does |
| --- | --- |
| [`ellaworx`](plugins/ellaworx) | Connects Claude or Grok to Ellaworx and adds two skills. `decision-gateway-setup`: add a decision provider, choose environments and a fallback, write and publish a decision schema, test it, call it from your app and watch how it performs. `agent-lifecycle`: import agents from Vapi, Retell, ElevenLabs or Telnyx, change their config, check them for drift, deploy them to an environment and read deployment records. |

## Install

Claude Code:

```bash
claude plugin marketplace add ellavox-ai/ellaworx-claude-plugins
```

```bash
claude plugin install ellaworx@ellaworx
```

Grok Build:

```bash
grok plugin install ellavox-ai/ellaworx-plugins#plugins/ellaworx
```

claude.ai and Cowork: open Settings, Plugins, find **Ellaworx** and add it. If it
isn't listed for you, add a custom connector with the address
`https://platform.ellaworx.ai/api/mcp`.

Skill only (claude.ai upload or another skill-aware agent): zip a folder under
`plugins/ellaworx/skills/` and upload it, then add the connector yourself.

You need an Ellaworx account. Sign in when your client asks (in Claude Code,
from `/mcp`; in Grok Build, from `/mcps`), then pick one organization and allow
access. The connector acts with your own role, and the assistant confirms every
change in the conversation. The plugin's [README](plugins/ellaworx/README.md)
lists what it sends where.

## Repository layout

```text
.claude-plugin/marketplace.json   the marketplace: lists every plugin here
plugins/ellaworx/
  .claude-plugin/plugin.json      plugin manifest
  .mcp.json                       the Ellaworx connector (remote MCP server)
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

```bash
npx @xai-official/grok@1.0.122 plugin validate plugins/ellaworx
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

Grok Build has no manifest of its own here: it reads `.claude-plugin/plugin.json`
when a plugin has no `.grok-plugin/plugin.json`. The
[xAI marketplace](https://github.com/xai-org/plugin-marketplace) lists a plugin
by repository, folder and commit. Once ours is listed, its daily job proposes the
new commit when `version` changes, and xAI reviews it before Grok users get it.

### The mirror

After the checks pass on `main`, the `mirror` job in
`.github/workflows/validate.yml` pushes the same commit to
`ellavox-ai/ellaworx-plugins`, so commit hashes match in both repositories. The
xAI marketplace reads the mirror; Claude's plugin directory reads this
repository, and its listing cannot move to another one.

The job signs in with a deploy key that can write to the mirror only: the public
half is a deploy key on the mirror, the private half is this repository's
`MIRROR_DEPLOY_KEY` Actions secret. It never force-pushes, so it fails if
someone commits to the mirror directly.

## Support

support@ellavox.ai. For a bug in the plugin, open an issue here.

## License

[MIT](LICENSE)
