import { readFileSync } from "node:fs";

const LIGHT = JSON.parse(readFileSync("json/tokens.json", "utf8"));
const DARK = { color: { ...LIGHT.color, ...JSON.parse(readFileSync("json/dark.json", "utf8")).color } };

const resolve = (tokens) => (path) => {
	const value = path.reduce((node, key) => node?.[key], tokens);
	if (typeof value !== "string") throw new Error(`Jeton inconnu : {${path.join(".")}}`);
	return value;
};

export const THEMES = { light: resolve(LIGHT), dark: resolve(DARK) };
