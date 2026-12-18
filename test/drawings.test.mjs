import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const SOURCE_PATHS = ["tokens/characters/", "tokens/logo/"];
const HEX = /#[0-9a-f]{3,8}\b/i;
const ALIAS = /\{([a-z0-9.-]+)\}/g;

const readColorNames = (path) =>
	new Set([...readFileSync(path, "utf8").matchAll(/--color-([a-z0-9-]+):/g)].map((match) => match[1]));

const THEMES = { light: readColorNames("css/tokens.css"), dark: readColorNames("css/dark.css") };

const DRAWINGS = SOURCE_PATHS.flatMap((path) =>
	readdirSync(path).map((file) => [file.replace(".svg", ""), readFileSync(`${path}${file}`, "utf8")]),
);

for (const [name, svg] of DRAWINGS) {
	test(`${name} holds no hex colour`, () => {
		// then
		assert.doesNotMatch(svg, HEX);
	});

	for (const [theme, colors] of Object.entries(THEMES)) {
		test(`${name}: every alias exists as a semantic colour in ${theme}`, () => {
			// given
			const aliases = [...svg.matchAll(ALIAS)].map((match) => match[1].replace(/^color\./, "").replaceAll(".", "-"));

			// then
			assert.deepEqual(
				aliases.filter((alias) => !colors.has(alias)),
				[],
			);
		});
	}
}
