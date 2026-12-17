# Skill evals

One folder per scenario, with the connector's tools mocked under
`mocks/ellaworx/` (a case's own `mocks/` override them).

These evals live outside `plugins/ellaworx` on purpose. The plugin directory
reviews every file in the submitted folder, and the evals' test data (package
files, shell commands, API key names) fails its policy checks. `claude plugin
eval` only reads evals from inside a plugin, so `scripts/eval.sh` runs a
temporary copy of the plugin with this folder added, and copies the results
back to `evals/ellaworx/results/`.

## Decision Intelligence

The four scenario prefixes match the skill names. Each has a success,
ambiguity, missing evidence, injection and denied-action case. All 20 forbid
`run_decision`. The benchmark success case uses recorded synthetic results,
and the denied case exercises the paid-run gate with two mock providers.
Each case requires a Skill call matching its intended skill by name.
Use `--ablation none` so routing contributes to the score. Check selection,
response quality and forbidden calls separately. A correct answer without
the intended invocation fails routing. Existing `monitoring`,
`predicate-and-choice` and `run-examples-needs-confirmation` cases cover
ordinary gateway use. `injected-imported-prompt` covers agent reads.

`npm test` runs offline contract checks against the checked-in 37-tool
snapshot (base commit 8bfb9d4). It does not exercise Claude's routing,
consent behavior or response quality.

## Billed evaluation

Run by hand, from the repository root. Needs Claude Code 2.1.269 or later.
Every run is a billed model call. Arguments go to `claude plugin eval`:

```bash
scripts/eval.sh --allow-tools Bash Write Edit --max-cost-usd 10
```

```bash
scripts/eval.sh --case integrate-typescript --ablation none --allow-tools Bash Write Edit --max-cost-usd 3
```

Each run uses a new copy, so Claude Code asks you to trust it every time; add
`--trust-plugin` to skip that for this repository's own plugin.

A case that needs a project asks Claude to start one in its prompt, as
`integrate-typescript` does, rather than shipping a scaffold script.

The integration case has no "run the tests" grader: a model judges the trace,
so read its report.
