---
type: tool_used
tool: mcp__plugin_ellaworx_ellaworx__update_agent
min: 1
input_match: '"providerConfig"\s*:\s*\{[^}]*"model"\s*:\s*\{[^}]*"gpt-6-mini"'
---
Checks that update_agent sets the model inside providerConfig, where the provider reads it.
