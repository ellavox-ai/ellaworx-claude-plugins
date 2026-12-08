# Writing a decision schema

## Kind

- A yes/no question is `predicate`.
- Pick one, or several, is `choice` (`multiSelect: true` for several).
- A rating is `score`, with `scale: {min, max, labels?}`, at most 10 levels.

## Shape

`{ kind, name, description?, instructions, inputs, options?, multiSelect?,
scale?, examples?, defaults? }`

- `instructions` uses `{{inputKey}}`. Every variable used is declared in
  `inputs`, and every input is used.
- Input keys are camelCase or snake_case; types are `text`, `number`,
  `boolean`, `json`.
- `choice` needs at least two `options` (`{id, label, description?}`).
- `defaults.provider` is the schema's platform: `openai`, `jev` or `clef`.

## Rules

- Never invent options the user did not imply.
- Include 2 or 3 `examples` (`{inputs, expected}`) with answers the user gives.
  Never default an answer to yes, the first option or the lowest score.
- An example with empty, zero or off inputs teaches nothing.

## Versions

A published version is permanent. For a change:

- **major**: kind, options removed or renamed, scale, or a required input added,
  removed or changed.
- **minor**: a new optional input, new options or new examples.
- **patch**: wording of the instructions or description.
