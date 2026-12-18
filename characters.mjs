import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { replaceAliases } from "./aliases.mjs";
import { THEMES } from "./themes.mjs";

const SOURCE_PATH = "tokens/characters/";
const SVG_PATH = "svg/";
const DART_PATH = "dart/lib/src/";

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

for (const [theme, toValue] of Object.entries(THEMES)) {
	const characters = SOURCES.map(([name, svg]) => [name, replaceAliases(svg, toValue)]);
	mkdirSync(`${SVG_PATH}${theme}`, { recursive: true });
	characters.forEach(([name, svg]) => writeFileSync(`${SVG_PATH}${theme}/${name}.svg`, svg));
	const className = `${theme[0].toUpperCase()}${theme.slice(1)}Characters`;
	writeFileSync(`${DART_PATH}${theme}_characters.dart`, dartClass(className, characters));
}
