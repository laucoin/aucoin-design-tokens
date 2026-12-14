import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const GRID_UNIT = 4;
const FAMILIES = ["space", "size"];

const dimensions = (node, path) =>
	node.$value?.unit
		? [[path.join("."), node.$value.value]]
		: Object.entries(node)
				.filter(([key]) => !key.startsWith("$"))
				.flatMap(([key, child]) => dimensions(child, [...path, key]));

const GRID_TOKENS = FAMILIES.flatMap((family) =>
	dimensions(JSON.parse(readFileSync(`tokens/${family}.json`, "utf8"))[family], [family]),
);

for (const [name, value] of GRID_TOKENS) {
	test(`${name} is a multiple of ${GRID_UNIT}`, () => {
		// then
		assert.equal(value % GRID_UNIT, 0, `${value}`);
	});
}
