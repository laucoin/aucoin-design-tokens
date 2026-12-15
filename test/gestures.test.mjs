import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const SHEET = readFileSync("css/characters.css", "utf8");
const MOTION_ALLOWED = /@media \(prefers-reduced-motion: no-preference\) \{\n[\s\S]*?\n\}/g;
const GESTURE = /^\t(\S[^{}]*?) \{([^}]*)\}/gm;

const captures = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);

const GESTURES = (SHEET.match(MOTION_ALLOWED) ?? []).flatMap((block) =>
	[...block.matchAll(GESTURE)].map(([, selector, declarations]) => ({ selector, declarations })),
);
const KEYFRAMES = captures(SHEET, /@keyframes ([\w-]+)/g);
const PUBLISHED_IDS = Object.fromEntries(
	["light", "dark"].map((theme) => [
		theme,
		readdirSync(`svg/${theme}`).flatMap((file) =>
			captures(readFileSync(`svg/${theme}/${file}`, "utf8"), /\bid="([^"]+)"/g),
		),
	]),
);

test("every keyframes name is prefixed for characters", () => {
	// then
	assert.notEqual(KEYFRAMES.length, 0);
	assert.deepEqual(
		KEYFRAMES.filter((name) => !name.startsWith("character-")),
		[],
	);
});

test("gestures play exactly the keyframes of the sheet", () => {
	// given
	const played = captures(SHEET, /animation:\s*([\w-]+)/g);

	// then
	assert.deepEqual([...new Set(played)].sort(), [...KEYFRAMES].sort());
});

test("nothing is animated when the user asks to reduce motion", () => {
	// given
	const alwaysApplied = SHEET.replace(MOTION_ALLOWED, "");

	// then
	assert.doesNotMatch(alwaysApplied, /\banimation/);
});

for (const [theme, ids] of Object.entries(PUBLISHED_IDS)) {
	test(`every gesture targets a part of a ${theme} character, without any ancestor`, () => {
		// given
		const targets = GESTURES.map(({ selector }) => selector.match(/^#([\w-]+)/)?.[1] ?? selector);

		// then
		assert.notEqual(targets.length, 0);
		assert.deepEqual(
			targets.filter((target) => !ids.includes(target)),
			[],
		);
	});
}

test("every moving part of a character has a gesture", () => {
	// given
	const isTargeted = (id) => GESTURES.some(({ selector }) => selector.split(" ")[0] === `#${id}`);

	// then
	assert.deepEqual(
		PUBLISHED_IDS.light.filter((id) => !isTargeted(id)),
		[],
	);
});

test("every gesture with an origin pivots on its own part of the drawing", () => {
	// given
	const pivoting = GESTURES.filter(({ declarations }) => declarations.includes("transform-origin:"));

	// then
	assert.notEqual(pivoting.length, 0);
	assert.deepEqual(
		pivoting
			.filter(({ declarations }) => !declarations.includes("transform-box: fill-box;"))
			.map(({ selector }) => selector),
		[],
	);
});

test("every variable read by the sheet is a published token", () => {
	// given
	const tokens = captures(readFileSync("css/tokens.css", "utf8"), /(--[\w-]+):/g);

	// then
	assert.deepEqual(
		captures(SHEET, /var\((--[\w-]+)\)/g).filter((variable) => !tokens.includes(variable)),
		[],
	);
});
