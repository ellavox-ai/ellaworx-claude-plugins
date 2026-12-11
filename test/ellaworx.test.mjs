/**
 * Keeps the ellaworx plugin consistent with the connector it describes.
 *
 * `evals/mocks/ellaworx/_tools.json` is the connector's `tools/list`. Each skill
 * may name only tools listed there, and every eval mock must answer in the
 * shape of its tool's `outputSchema`.
 */

import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import Ajv from "ajv";

const ROOT = join(import.meta.dirname, "..");
const PLUGIN = join(ROOT, "plugins/ellaworx");
const SKILLS = join(PLUGIN, "skills");
const EVALS = join(PLUGIN, "evals");
const MOCKS = join(EVALS, "mocks/ellaworx");

const read = (path) => readFileSync(path, "utf8");
const json = (path) => JSON.parse(read(path));
const withoutFrontmatter = (text) => text.replace(/^---\n[\s\S]*?\n---\n/, "");

const { tools } = json(join(MOCKS, "_tools.json"));
const toolNames = tools.map((tool) => tool.name).sort();

/** Tools each skill must name: its entry and exit points. */
const REQUIRED_TOOLS = {
	"decision-gateway-setup": ["get_setup_status", "get_decision_integration"],
	"agent-lifecycle": ["deploy_agents", "get_deployment_job"],
};

const skills = readdirSync(SKILLS).filter((name) =>
	statSync(join(SKILLS, name)).isDirectory(),
);

/** SKILL.md and every reference page of one skill, as one text. */
function skillText(name) {
	const dir = join(SKILLS, name);
	const references = join(dir, "references");
	return [
		join(dir, "SKILL.md"),
		...(existsSync(references)
			? readdirSync(references).map((file) => join(references, file))
			: []),
	]
		.map(read)
		.join("\n");
}

/**
 * Backticked snake_case words that read like a connector tool: a known verb
 * prefix, or any name the connector lists.
 */
const TOOL_VERBS =
	/^(?:get|list|add|set|create|test|validate|check|save|publish|update|run|import|deploy|delete|remove|verify)_[a-z_]+$/;
function namedTools(text) {
	return new Set(
		[...text.matchAll(/`([a-z]+(?:_[a-z]+)+)`/g)]
			.map((match) => match[1])
			.filter((name) => TOOL_VERBS.test(name) || toolNames.includes(name)),
	);
}

const cases = readdirSync(EVALS).filter(
	(name) =>
		// `results/` is what `claude plugin eval` writes locally.
		!["mocks", "results"].includes(name) &&
		statSync(join(EVALS, name)).isDirectory(),
);
const mocks = [MOCKS, ...cases.map((name) => join(EVALS, name, "mocks/ellaworx"))]
	.filter(existsSync)
	.flatMap((dir) =>
		readdirSync(dir)
			.filter((file) => file.endsWith(".md"))
			.map((file) => join(dir, file)),
	);

describe("the ellaworx plugin", () => {
	it("has the skills it is expected to have", () => {
		assert.deepEqual([...skills].sort(), Object.keys(REQUIRED_TOOLS).sort());
	});

	for (const name of skills) {
		describe(`skill ${name}`, () => {
			const text = skillText(name);
			const named = namedTools(text);

			it("names only tools the connector has", () => {
				assert.deepEqual(
					[...named].filter((tool) => !toolNames.includes(tool)),
					[],
				);
				for (const tool of REQUIRED_TOOLS[name] ?? []) {
					assert.ok(named.has(tool), `${name} names ${tool}`);
				}
				assert.ok(!text.includes("mcp__"));
			});

			it("keeps to spec-only frontmatter, named like its folder", () => {
				const frontmatter =
					read(join(SKILLS, name, "SKILL.md")).split("---")[1] ?? "";
				const keys = [...frontmatter.matchAll(/^([a-zA-Z_-]+):/gm)].map(
					(match) => match[1],
				);

				assert.deepEqual(keys, ["name", "description"]);
				assert.ok(frontmatter.includes(`name: ${name}\n`));
				assert.ok(
					(frontmatter.split("description: ")[1]?.trim().length ?? 0) <
						1025,
				);
			});
		});
	}

	it("is listed in the marketplace and ships no key", () => {
		const marketplace = json(join(ROOT, ".claude-plugin/marketplace.json"));
		const server = json(join(PLUGIN, ".mcp.json")).mcpServers.ellaworx;

		assert.equal(marketplace.plugins[0].source, "./plugins/ellaworx");
		assert.deepEqual(server, {
			type: "http",
			url: "https://platform.ellaworx.ai/api/mcp",
		});
	});
});

describe("the plugin's evals", () => {
	const ajv = new Ajv({ allErrors: true, strict: false });

	for (const path of mocks) {
		const label = path.slice(EVALS.length + 1);
		it(`${label} matches its tool's output schema`, () => {
			const name = path.split("/").at(-1).replace(".md", "");
			const tool = tools.find((row) => row.name === name);
			assert.ok(tool, `${name} is a connector tool`);

			const validate = ajv.compile(tool.outputSchema);
			const output = JSON.parse(withoutFrontmatter(read(path)));
			assert.ok(validate(output), ajv.errorsText(validate.errors));
		});
	}

	it("mocks every tool by default", () => {
		const mocked = readdirSync(MOCKS)
			.filter((file) => file.endsWith(".md"))
			.map((file) => file.replace(".md", ""))
			.sort();

		assert.deepEqual(mocked, toolNames);
	});

	// `claude plugin eval` refuses to load a case with any other value.
	it("uses only match values the eval runner accepts", () => {
		for (const name of cases) {
			const dir = join(EVALS, name, "graders");
			for (const file of readdirSync(dir)) {
				const match = read(join(dir, file)).match(/^match: (.+)$/m)?.[1];
				if (match) {
					assert.match(match, /^(not_contains|"count:\d+")$/, `${name}/${file}`);
				}
			}
		}
	});

	it("gives every case a prompt and graders", () => {
		assert.ok(cases.length > 0);
		for (const name of cases) {
			assert.ok(existsSync(join(EVALS, name, "prompt.md")), name);
			assert.ok(readdirSync(join(EVALS, name, "graders")).length > 0, name);
		}
	});
});
