# Deploying agents

A deploy pushes agents' Ellaworx config to their provider in one environment. It
changes the live agents that callers reach.

1. `list_environments` and confirm the environment by name. Never assume
   production.
2. `deploy_agents` without `confirm`, with the environment, the stable keys and
   the scope: `full` (the default) or `prompt-only`. Nothing is deployed yet.
3. Show the preview:
   - the environment;
   - each agent and what will change: prompt versions, tools added or removed,
     the names of changed settings, variables;
   - warnings;
   - that the environment may need an approval, which shows only once the
     deploy is sent.

   An agent without changes needs no deploy; say so rather than sending it.
4. Wait for an explicit yes. Then call `deploy_agents` with the same
   environment, agents and scope, `confirm: true` and the preview's
   `confirmToken`. The token lasts 15 minutes. It is refused if the agents
   changed since the preview; then show the new preview and ask again.
5. `get_deployment_job` with the job id until `done` is true. Report each
   agent's result.

What can come back:

- **Blocked by governance**: a prompt or tool version was flagged. Give the
  message and the link. Do not retry, and do not suggest a way around it.
- **Waiting for approval** (`pending_approval`): the deploy waits for the
  environment's approvers. Give the link, and name the approvers from one
  `get_deployment_job`. Then stop checking the job: it moves when they act.
  The user cannot approve their own deploy.
- **No other approver**: the user is the environment's only approver, so the
  deploy was refused. An organization admin can add an approver.
- **Self-approval refused**: the user cannot approve their own deploy. Someone
  else must.
- **Partial**: some agents deployed and some failed. List each failure.
  Offer to deploy only the failed ones again.
- **Denied**: an approver refused the deploy. Report it and stop.

This skill does not approve, deny, schedule, remove or roll back deploys. Send
the user to the web app for those.
