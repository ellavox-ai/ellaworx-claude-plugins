/**
 * Rewrites the eval snapshot of the connector's tools from the live server.
 *
 *   ELLAWORX_API_KEY=... npm run refresh-tools
 *
 * The key is an Ellaworx API key with the `decisions:read` scope: the server
 * lists every tool to any caller that may connect. ELLAWORX_MCP_URL points the
 * script at another deployment; it defaults to the plugin's `.mcp.json`.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const PLUGIN = join(import.meta.dirname, "../plugins/ellaworx");
const SNAPSHOT = join(PLUGIN, "evals/mocks/ellaworx/_tools.json");

const key = process.env.ELLAWORX_API_KEY;
if (!key) {
	console.error("Set ELLAWORX_API_KEY to an API key with the decisions:read scope.");
	process.exit(1);
}
const url =
	process.env.ELLAWORX_MCP_URL ??
	JSON.parse(readFileSync(join(PLUGIN, ".mcp.json"), "utf8")).mcpServers
		.ellaworx.url;

const client = new Client({ name: "ellaworx-refresh-tools", version: "1.0.0" });
await client.connect(
	new StreamableHTTPClientTransport(new URL(url), {
		requestInit: { headers: { Authorization: `Bearer ${key}` } },
	}),
);
try {
	const tools = [];
	let cursor;
	do {
		const page = await client.listTools(cursor ? { cursor } : {});
		tools.push(...page.tools);
		cursor = page.nextCursor;
	} while (cursor);

	writeFileSync(SNAPSHOT, `${JSON.stringify({ tools }, null, "\t")}\n`);
	console.log(`Wrote ${tools.length} tools from ${url} to ${SNAPSHOT}`);
} finally {
	await client.close();
}
