# Skill evals

One folder per scenario, with the connector's tools mocked under
`mocks/ellaworx/` (a case's own `mocks/` override them).

Run by hand, from the repository root. Needs Claude Code 2.1.269 or later.
Every run is a billed model call.

```bash
claude plugin eval plugins/ellaworx --scaffold --allow-tools Bash Write Edit --max-cost-usd 10
```

The integration case has no "run the tests" grader: a model judges the trace,
so read its report.
