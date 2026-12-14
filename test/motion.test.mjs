import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const LITERAL_DURATION = /:[^;{}]*\b\d+(\.\d+)?m?s\b/g;

test("the documentation page holds no literal duration", () => {
	// given
	const template = readFileSync("site-src/index.html", "utf8");

	// then
	assert.deepEqual(template.match(LITERAL_DURATION) ?? [], []);
});
