import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { replaceAliases } from "./aliases.mjs";

const SOURCE_PATH = "tokens/characters/";
const SVG_PATH = "svg/";
const DART_PATH = "dart/lib/src/";

const LIGHT = JSON.parse(readFileSync("json/tokens.json", "utf8"));
const DARK = { color: { ...LIGHT.color, ...JSON.parse(readFileSync("json/dark.json", "utf8")).color } };
const THEMES = { light: LIGHT, dark: DARK };

const resolve = (tokens) => (path) => {
	const value = path.reduce((node, key) => node?.[key], tokens);
	if (typeof value !== "string") throw new Error(`Jeton inconnu : {${path.join(".")}}`);
	return value;
};

const dartClass = (className, characters) =>
	[
		"// Do not edit directly, this file was auto-generated.",
		"",
		`class ${className} {`,
		`  ${className}._();`,
		...characters.map(([name, svg]) => `\n  static const ${name} = r'''\n${svg}''';`),
		"}",
		"",
	].join("\n");

const SOURCES = readdirSync(SOURCE_PATH).map((file) => [
	file.replace(".svg", ""),
	readFileSync(`${SOURCE_PATH}${file}`, "utf8"),
]);

for (const [theme, tokens] of Object.entries(THEMES)) {
	const characters = SOURCES.map(([name, svg]) => [name, replaceAliases(svg, resolve(tokens))]);
	mkdirSync(`${SVG_PATH}${theme}`, { recursive: true });
	characters.forEach(([name, svg]) => writeFileSync(`${SVG_PATH}${theme}/${name}.svg`, svg));
	const className = `${theme[0].toUpperCase()}${theme.slice(1)}Characters`;
	writeFileSync(`${DART_PATH}${theme}_characters.dart`, dartClass(className, characters));
}
