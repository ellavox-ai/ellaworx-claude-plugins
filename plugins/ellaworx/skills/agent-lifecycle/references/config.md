# Changing an agent's config

An agent in Ellaworx has a draft: its name, model, tags, variables, prompt
references, tools, knowledge bases and provider settings. Changing the draft
changes nothing live. The change reaches the provider only when it is deployed.

1. `get_agent` for the stable key. If the user is unsure which agent, use
   `list_agents` with `search`.
2. Work out the smallest change that does what the user asked. Prompts are
   referenced by registry and version: point the agent at a different version
   rather than pasting prompt text.
   To change the model, set it inside `providerConfig`, where `get_agent`
   shows the provider keeps it (for Vapi, `providerConfig.model.model`). The
   top-level `model` alone does not change what the provider runs. Send only
   the keys that change: `providerConfig` is merged into what is stored.
3. `update_agent` without `confirm`. It returns each field before and after,
   and writes nothing.
4. Show that list. After a yes, `update_agent` with the same changes,
   `confirm: true` and the `confirmToken` from step 3. If the token is refused
   because the agent changed meanwhile, show the new preview and ask again.
5. Say that the draft is saved and nothing is live yet, and that the agent now
   shows as `stale` wherever it is deployed. Offer to deploy it, following
   [deploy.md](deploy.md).

Provider settings that hold secrets are not shown and cannot be set here.
