import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const SITE_PATH = "site/";
const TOKENS = JSON.parse(readFileSync("json/tokens.json", "utf8"));
const DARK = JSON.parse(readFileSync("json/dark.json", "utf8"));
const TEMPLATE = readFileSync("site-src/index.html", "utf8");

const variable = (path) => `var(--${path.join("-")})`;

const leaves = (node, path = []) =>
	typeof node !== "object" || "value" in node || "fontFamily" in node
		? [[path, node]]
		: Object.entries(node).flatMap(([key, child]) => leaves(child, [...path, key]));

const swatch = ([path]) =>
	`<figure><div class="swatch" style="background:${variable(path)}"></div><figcaption>${path.slice(1).join(".")}</figcaption></figure>`;

const textStyle = ([path]) => `<p style="font:${variable(path)}">${path.slice(1).join(".")} · Devis signé le 29/12</p>`;

const bar =
	(dimension) =>
	([path, value]) =>
		`<figure><div class="bar" style="${dimension}:${variable(path)}"></div><figcaption>${path.slice(1).join(".")} · ${value.value}</figcaption></figure>`;

const radius = ([path, value]) =>
	`<figure><div class="corner" style="border-radius:${variable(path)}"></div><figcaption>${path.slice(1).join(".")} · ${value.value}</figcaption></figure>`;

const sections = {
	"{{colors}}": leaves(DARK.color, ["color"]).map(swatch).join(""),
	"{{text}}": leaves(TOKENS.text, ["text"]).map(textStyle).join(""),
	"{{space}}": leaves(TOKENS.space, ["space"]).map(bar("width")).join(""),
	"{{radius}}": leaves(TOKENS.radius, ["radius"]).map(radius).join(""),
	"{{touch}}": leaves(TOKENS.size, ["size"]).map(bar("height")).join(""),
};

mkdirSync(SITE_PATH, { recursive: true });
writeFileSync(
	`${SITE_PATH}index.html`,
	Object.entries(sections).reduce((html, [slot, content]) => html.replace(slot, content), TEMPLATE),
);
