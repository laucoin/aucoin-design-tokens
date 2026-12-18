import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const SOURCE_PATH = "tokens/characters/";
const ID = /id="([^"]+)"/g;

const CHARACTERS = readdirSync(SOURCE_PATH).map((file) => [
	file.replace(".svg", ""),
	readFileSync(`${SOURCE_PATH}${file}`, "utf8"),
]);

for (const [name, svg] of CHARACTERS) {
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
