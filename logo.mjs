import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-wasm";
import { replaceAliases } from "./aliases.mjs";
import "./resvg.mjs";
import { THEMES } from "./themes.mjs";

const SOURCE_PATH = "tokens/logo/";
const PNG_WIDTH = 160;

const toPng = (svg) => new Resvg(svg, { fitTo: { mode: "width", value: PNG_WIDTH } }).render().asPng();

for (const [theme, toValue] of Object.entries(THEMES)) {
	mkdirSync(`png/${theme}`, { recursive: true });
	for (const file of readdirSync(SOURCE_PATH)) {
		const svg = replaceAliases(readFileSync(`${SOURCE_PATH}${file}`, "utf8"), toValue);
		writeFileSync(`svg/${theme}/${file}`, svg);
		writeFileSync(`png/${theme}/${file.replace(".svg", ".png")}`, toPng(svg));
	}
}
