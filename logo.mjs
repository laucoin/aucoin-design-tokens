import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { replaceAliases } from "./aliases.mjs";
import { THEMES } from "./themes.mjs";

const SOURCE_PATH = "tokens/logo/";

for (const [theme, toValue] of Object.entries(THEMES)) {
	for (const file of readdirSync(SOURCE_PATH)) {
		writeFileSync(`svg/${theme}/${file}`, replaceAliases(readFileSync(`${SOURCE_PATH}${file}`, "utf8"), toValue));
	}
}
