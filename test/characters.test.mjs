import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const SOURCE_PATH = "tokens/characters/";
const HEX = /#[0-9a-f]{3,8}\b/i;
const ALIAS = /\{([a-z0-9.-]+)\}/g;
const ID = /id="([^"]+)"/g;

const readColorNames = (path) =>
	new Set([...readFileSync(path, "utf8").matchAll(/--color-([a-z0-9-]+):/g)].map((match) => match[1]));

const THEMES = { light: readColorNames("css/tokens.css"), dark: readColorNames("css/dark.css") };

const CHARACTERS = readdirSync(SOURCE_PATH).map((file) => [
	file.replace(".svg", ""),
	readFileSync(`${SOURCE_PATH}${file}`, "utf8"),
]);

for (const [name, svg] of CHARACTERS) {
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

	test(`${name}: every id is prefixed with the character name`, () => {
		// given
		const ids = [...svg.matchAll(ID)].map((match) => match[1]);

		// then
		assert.deepEqual(
			ids.filter((id) => !id.startsWith(`${name}-`)),
			[],
		);
	});
}
