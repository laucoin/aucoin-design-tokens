import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const ALIAS = /\{[a-z0-9.-]+\}/g;

const readLogo = (name) => readFileSync(`tokens/logo/${name}.svg`, "utf8");

test("the logo on a fill is the same drawing as the logo on the page", () => {
	// given
	const onPage = readLogo("aucoin").replace(ALIAS, "");

	// when
	const onFill = readLogo("aucoin-on-fill").replace(ALIAS, "");

	// then
	assert.equal(onFill, onPage);
});

test("the logo on a fill holds one colour", () => {
	// when
	const colors = new Set(readLogo("aucoin-on-fill").match(ALIAS));

	// then
	assert.deepEqual([...colors], ["{color.role.on-fill}"]);
});
