import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { Resvg } from "@resvg/resvg-wasm";
import "../resvg.mjs";

const ALIAS = /\{[a-z0-9.-]+\}/g;

const readLogo = (name) => readFileSync(`tokens/logo/${name}.svg`, "utf8");

const decode = (png) => {
	const [width, height] = [png.readUInt32BE(16), png.readUInt32BE(20)];
	const image = `<image width="${width}" height="${height}" href="data:image/png;base64,${png.toString("base64")}"/>`;
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${image}</svg>`;
	const pixels = Buffer.from(new Resvg(svg).render().pixels);
	const offset = ([x, y]) => (Math.floor((y / 100) * height) * width + Math.floor((x / 100) * width)) * 4;
	return {
		width,
		height,
		colorAt: (point) => `#${pixels.toString("hex", offset(point), offset(point) + 3).toUpperCase()}`,
		alphaAt: (point) => pixels[offset(point) + 3],
	};
};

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

const ANGLE_CORNER = [14, 86];
const CHEVRON_TIP = [60, 20];
const DOT_CENTER = [60, 62];

for (const theme of ["light", "dark"]) {
	for (const name of ["aucoin", "aucoin-on-fill"]) {
		test(`the ${theme} PNG of ${name} shows the angles and the dot of its SVG on a transparent background`, () => {
			// given
			const svg = readFileSync(`svg/${theme}/${name}.svg`, "utf8");
			const [, stroke] = svg.match(/stroke="(#[0-9A-F]{6})"/);
			const [, dot] = svg.match(/<circle [^>]*fill="(#[0-9A-F]{6})"/);

			// when
			const { width, height, colorAt, alphaAt } = decode(readFileSync(`png/${theme}/${name}.png`));

			// then
			assert.deepEqual([width, height], [160, 160]);
			assert.equal(alphaAt([0, 0]), 0);
			assert.deepEqual([ANGLE_CORNER, CHEVRON_TIP, DOT_CENTER].map(colorAt), [stroke, stroke, dot]);
		});
	}
}
