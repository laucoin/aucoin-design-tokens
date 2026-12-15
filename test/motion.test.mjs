import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const LITERAL_DURATION = /:[^;{}]*\b\d+(\.\d+)?m?s\b/g;
const ANIMATED_FILES = ["site-src/index.html", "css/characters.css"];

for (const path of ANIMATED_FILES) {
	test(`${path} holds no literal duration`, () => {
		// given
		const content = readFileSync(path, "utf8");

		// then
		assert.deepEqual(content.match(LITERAL_DURATION) ?? [], []);
	});
}
