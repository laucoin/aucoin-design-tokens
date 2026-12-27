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
	["on-accent", "accent", TEXT],
	["feedback-success", "background-default", TEXT],
	["feedback-success", "background-panel", TEXT],
	["feedback-error", "background-default", TEXT],
	["feedback-error", "background-panel", TEXT],
	["feedback-warning", "background-default", TEXT],
	["feedback-warning", "background-panel", TEXT],
	["feedback-on-success", "feedback-success", TEXT],
	["feedback-on-warning", "feedback-warning", TEXT],
	["feedback-on-error", "feedback-error", TEXT],
	["feedback-on-success-surface", "feedback-success-surface", TEXT],
	["feedback-on-warning-surface", "feedback-warning-surface", TEXT],
	["feedback-on-error-surface", "feedback-error-surface", TEXT],
	["inverse-text", "inverse-surface", TEXT],
	["inverse-action", "inverse-surface", TEXT],
	["role-on-fill", "role-teal-fill", TEXT],
	["role-on-fill", "role-blue-fill", TEXT],
	["role-on-fill", "role-indigo-fill", TEXT],
	["role-on-fill", "role-terracotta-fill", TEXT],
	["role-teal-on-surface", "role-teal-surface", TEXT],
	["role-blue-on-surface", "role-blue-surface", TEXT],
	["role-indigo-on-surface", "role-indigo-surface", TEXT],
	["role-terracotta-on-surface", "role-terracotta-surface", TEXT],
	["border-interactive", "background-default", UI_PART],
	["border-interactive", "background-panel", UI_PART],
	["border-step", "background-default", UI_PART],
	["border-step", "background-panel", UI_PART],
	["feedback-success-border", "background-default", UI_PART],
	["feedback-warning-border", "background-default", UI_PART],
	["feedback-error-border", "background-default", UI_PART],
	["role-teal-border", "background-default", UI_PART],
	["role-blue-border", "background-default", UI_PART],
	["role-indigo-border", "background-default", UI_PART],
	["role-terracotta-border", "background-default", UI_PART],
	["character-accent", "background-default", UI_PART],
	["character-steam", "background-default", UI_PART],
	["role-teal-fill", "progress-track", UI_PART],
	["feedback-success", "progress-track", UI_PART],
	["switch-on", "background-default", UI_PART],
	["switch-on", "background-panel", UI_PART],
	["switch-off", "background-default", UI_PART],
	["switch-off", "background-panel", UI_PART],
	["switch-thumb", "switch-on", UI_PART],
	["switch-thumb", "switch-off", UI_PART],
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
