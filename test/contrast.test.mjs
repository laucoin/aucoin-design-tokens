import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const TEXT = 4.5;
const UI_PART = 3;

const PAIRS = [
	["text-primary", "background-default", TEXT],
	["text-primary", "background-panel", TEXT],
	["text-secondary", "background-default", TEXT],
	["text-secondary", "background-panel", TEXT],
	["accent", "background-default", TEXT],
	["accent", "background-panel", TEXT],
	["feedback-success", "background-default", TEXT],
	["feedback-success", "background-panel", TEXT],
	["feedback-error", "background-default", TEXT],
	["feedback-error", "background-panel", TEXT],
	["feedback-on-success-surface", "feedback-success-surface", TEXT],
	["inverse-text", "inverse-surface", TEXT],
	["inverse-action", "inverse-surface", TEXT],
	["role-on-fill", "role-teal-fill", TEXT],
	["role-on-fill", "role-blue-fill", TEXT],
	["role-on-fill", "role-indigo-fill", TEXT],
	["role-on-fill", "role-terracotta-fill", TEXT],
	["border-step", "background-default", UI_PART],
	["border-step", "background-panel", UI_PART],
	["character-accent", "background-default", UI_PART],
	["character-steam", "background-default", UI_PART],
];

const readColors = (path) =>
	Object.fromEntries(
		[...readFileSync(path, "utf8").matchAll(/--color-([a-z0-9-]+): (#[0-9a-f]{6});/g)].map((match) => [
			match[1],
			match[2],
		]),
	);

const LIGHT = readColors("css/tokens.css");
const THEMES = { light: LIGHT, dark: { ...LIGHT, ...readColors("css/dark.css") } };

const channel = (hex, offset) => {
	const value = parseInt(hex.slice(offset, offset + 2), 16) / 255;
	return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};

const luminance = (hex) => 0.2126 * channel(hex, 1) + 0.7152 * channel(hex, 3) + 0.0722 * channel(hex, 5);

const contrast = (first, second) => {
	const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a);
	return (light + 0.05) / (dark + 0.05);
};

for (const [theme, colors] of Object.entries(THEMES)) {
	for (const [foreground, background, minimum] of PAIRS) {
		test(`${theme}: ${foreground} on ${background} reaches ${minimum}:1`, () => {
			// given
			const ratio = contrast(colors[foreground], colors[background]);

			// then
			assert.ok(ratio >= minimum, `${ratio.toFixed(2)}:1`);
		});
	}
}
