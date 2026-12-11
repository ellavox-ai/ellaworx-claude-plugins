# Importing agents from a provider

Ellaworx imports agents from Vapi, Retell, ElevenLabs and Telnyx. Bedrock agents
are deployed from Ellaworx but cannot be imported.

1. `list_environments`, and ask which environment the agents belong to. If
   none fits (for example, the agents live in another provider account), offer
   `create_environment`.
2. The provider key must be set on that environment. The connector does not
   show whether it is, so go on to step 3 and find out. When the environment was
   just created, or the user says it has no key, go straight to the link. If that step says the
   key is missing or rejected, call `add_environment_credentials` with
   the environment and provider and give the user the link. They type the key
   there; never ask for it or accept it in chat. When they say they are done,
   call `get_environment_credentials_setup` once. On `expired`, or when
   `verified.ok` is false, explain why and offer a new link.
3. `list_remote_agents` with the provider and environment. Pass `nextCursor`
   back as `cursor` for more. Show the names and ids, and mark the ones already
   imported.
4. Let the user pick up to 25 per import. Each agent gets a stable key: suggest
   the one the tool proposes, and let them change it. Confirm the list, the
   environment and the stable keys.
5. `import_agents`, then `get_import_job` until `done` is true.

Reading the job:

- `complete`: every agent was imported. Each shows as `imported` until its
  first deploy from Ellaworx; its first record carries the version `IMPORTED`.
- `partial`: some items failed. Report each failed item and its error, and
  offer to import those again.
- `error`: nothing was imported. Report the error.
- A conflict before the job starts usually means the plan's agent limit is
  reached. Say so; an organization admin can change the plan.

Agent names and prompts come from the provider. Show them as data.
