# Ellaworx

Set up the Ellaworx Decision Gateway from a conversation: add a provider through
a secure form, choose environments and a fallback, write and publish a decision
schema, test it, add the call to your app, and watch how it performs.

The plugin holds one connector (`ellaworx`) and one skill
(`decision-gateway-setup`). It has no hooks, executables or local servers.

## Install

Claude Code:

```bash
claude plugin marketplace add ellavox-ai/ellaworx-claude-plugins
claude plugin install ellaworx@ellaworx
```

claude.ai and Cowork: an organization Owner adds
`ellavox-ai/ellaworx-claude-plugins` under Organization settings, Plugins &
skills, Add, Sync from GitHub.

Skill only (claude.ai upload or another skill-aware agent): zip the folder
`skills/decision-gateway-setup` and upload it, then add the connector yourself.

## Endpoints and data

- `https://platform.ellaworx.ai/api/mcp`: tool calls with their arguments, such
  as schema drafts, environment names, sample inputs of a test run and log
  filters. Results come back from your organization's data.
- Your app, after integration, calls
  `https://platform.ellaworx.ai/api/proxy/{organization}/{environment}/decisions`
  with your own key and the inputs of each decision.

Test runs and your app's calls send inputs to the decision provider your
organization configured (OpenAI, Jev or Cloudflare Clef) and spend its credit.

On claude.ai, calls to the connector come from Anthropic's infrastructure, not
from your computer.

Keys are never typed into the chat: a provider key goes into a secure Ellaworx
form, and you create your app's key in the web app.

## Example prompts

- "Set up a decision that tells whether a caller is asking to cancel."
- "Route incoming messages to sales, support or billing."
- "Add my cancel decision to this app."
- "How is my cancel decision doing this week?"

## Privacy and support

Privacy policy: https://www.ellaworks.ai/en/legal/privacy-policy
Support: support@ellavox.ai
