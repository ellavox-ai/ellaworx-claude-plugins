# Providers and fallbacks

| Type | In one line | The user needs |
| --- | --- | --- |
| `openai` | OpenAI's decisions API; a provider already added for chat counts | An OpenAI API key |
| `jev` | TypeSafe's decision model | A TypeSafe API key |
| `clef` | Cloudflare Workers AI; options limited to 64 with multi-select | A Cloudflare token and account id |

Chat-only providers, such as Anthropic, cannot run decisions.

Keys go into the secure form from `add_decision_provider`, never into the chat.

## Which provider runs

The one the request names, else the schema's `defaults.provider`, else the
environment's primary. The environment's primary and fallbacks follow in order,
at most 5 fallbacks. Each attempt has its own timeout within 50 s in total.

A request that names a provider or a model gets **no fallback**.

`check_schema_compatibility` says which providers can run a schema.
