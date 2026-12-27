import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { replaceAliases } from "./aliases.mjs";

const SITE_PATH = "site/";
const TOKENS = JSON.parse(readFileSync("json/tokens.json", "utf8"));
const DARK = JSON.parse(readFileSync("json/dark.json", "utf8"));
const TEMPLATE = readFileSync("site-src/index.html", "utf8");
const LOGO_PATH = "tokens/logo/";
const CHARACTERS_PATH = "tokens/characters/";
const CHARACTERS = JSON.parse(readFileSync("site-src/characters.json", "utf8"));

const variable = (path) => `var(--${path.join("-")})`;

const leaves = (node, path = []) =>
	typeof node !== "object" || Array.isArray(node) || "value" in node || "fontFamily" in node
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

const motion = ([path, value]) => {
	const property = path[1] === "easing" ? "animation-timing-function" : "animation-duration";
	const label = path[1] === "easing" ? `cubic-bezier(${value.join(", ")})` : `${value.value} ms`;
	return `<figure><div class="track"><div class="dot" style="${property}:${variable(path)}"></div></div><figcaption>${path.slice(1).join(".")} · ${label}</figcaption></figure>`;
};

const borderWidth = ([path, value]) =>
	`<figure><div class="line" style="border-top-width:${variable(path)}"></div><figcaption>${path.slice(1).join(".")} · ${value.value}</figcaption></figure>`;

const dimensions = (node, path) =>
	leaves(node, path)
		.filter(([, value]) => value.value)
		.map(([key, value]) => `${key.join(".")} ${value.value}`)
		.join(" · ");

const focusRing = () =>
	`<figure><span class="focus-ring">Bouton au focus</span><figcaption>${dimensions(TOKENS["focus-ring"])}</figcaption></figure>`;

const sheetHandle = () =>
	`<figure><div class="sheet-handle"></div><figcaption>${dimensions(TOKENS.sheet.handle, ["handle"])}</figcaption></figure>`;

const iconSize = ([path, value]) =>
	`<figure><div class="icon-size" style="width:${variable(path)};height:${variable(path)}"></div><figcaption>${path.slice(2).join(".")} · ${value.value}</figcaption></figure>`;

const iconStroke = ([path, value]) =>
	`<figure><svg class="icon-stroke" viewBox="0 0 24 24" aria-hidden="true" style="stroke-width:${variable(path)}"><path d="M15 6l-6 6 6 6" /></svg><figcaption>${path.slice(2).join(".")} · ${value.value}</figcaption></figure>`;

const iconTile = () =>
	`<figure><div class="icon-tile"></div><figcaption>${dimensions(TOKENS.icon.tile, ["tile"])}</figcaption></figure>`;

const switchSample = (state) =>
	`<figure><span class="switch" style="background:${variable(["color", "switch", state])}" data-state="${state}"><span></span></span><figcaption>${state}</figcaption></figure>`;

const switchSizes = () => `<p>${dimensions(TOKENS.switch)}</p>`;

const progress = ([path, value]) =>
	`<figure><div class="progress" style="height:${variable(path)}"><div></div></div><figcaption>${path.slice(1).join(".")} · ${value.value}</figcaption></figure>`;

const shadow = (name) =>
	`<figure><div class="lifted" style="box-shadow:${variable(["shadow", name])}"></div><figcaption>${name}</figcaption></figure>`;

const fontSize = ([path, value]) =>
	`<p style="font-family:${variable(["font", "family", "text"])};font-size:${variable(path)}">${path.slice(2).join(".")} · ${value.value} px · Devis signé le 29/12</p>`;

const inlineDrawing = (path) =>
	replaceAliases(readFileSync(path, "utf8"), variable).replace('role="img"', 'aria-hidden="true"');

const character = (file) => {
	const svg = inlineDrawing(`${CHARACTERS_PATH}${file}`);
	const [, name] = svg.match(/aria-label="([^"]+)"/);
	const { role, movement, example } = CHARACTERS[file.replace(".svg", "")];
	return `<figure class="character">${svg}<figcaption><b>${name}</b> · ${role} ${movement} Exemple : « ${example} »</figcaption></figure>`;
};

const logo = (file) => {
	const name = file.replace(".svg", "");
	const svg = inlineDrawing(`${LOGO_PATH}${file}`);
	return `<figure><div class="logo ${name}">${svg}</div><figcaption>${name}</figcaption></figure>`;
};

const link = () =>
	`<figure><a class="link" href="#">Mes chantiers</a> <a class="link link-small" href="#">Confidentialité</a><figcaption>${dimensions(TOKENS.link)}</figcaption></figure>`;

const menu = () =>
	`<figure><div class="menu"><span>Mon compte</span><span>Se déconnecter</span></div><figcaption>${dimensions(TOKENS.menu)}</figcaption></figure>`;

const sections = {
	"{{logo}}": readdirSync(LOGO_PATH).map(logo).join(""),
	"{{characters}}": readdirSync(CHARACTERS_PATH).map(character).join(""),
	"{{colors}}": leaves(DARK.color, ["color"]).map(swatch).join(""),
	"{{text}}": leaves(TOKENS.text, ["text"]).map(textStyle).join(""),
	"{{font-size}}": leaves(TOKENS.font.size, ["font", "size"]).map(fontSize).join(""),
	"{{border-width}}": leaves(TOKENS["border-width"], ["border-width"]).map(borderWidth).join(""),
	"{{focus-ring}}": focusRing(),
	"{{shadow}}": Object.keys(TOKENS.shadow).map(shadow).join(""),
	"{{space}}": leaves(TOKENS.space, ["space"]).map(bar("width")).join(""),
	"{{radius}}": leaves(TOKENS.radius, ["radius"]).map(radius).join(""),
	"{{motion}}": leaves(TOKENS.motion, ["motion"]).map(motion).join(""),
	"{{size}}": leaves(TOKENS.size, ["size"]).map(bar("height")).join(""),
	"{{sheet}}": sheetHandle(),
	"{{icon}}": [
		...leaves(TOKENS.icon.size, ["icon", "size"]).map(iconSize),
		...leaves(TOKENS.icon.stroke, ["icon", "stroke"]).map(iconStroke),
		iconTile(),
	].join(""),
	"{{progress}}": leaves(TOKENS.progress, ["progress"]).map(progress).join(""),
	"{{switch}}": [switchSample("on"), switchSample("off")].join("") + switchSizes(),
	"{{link}}": link(),
	"{{menu}}": menu(),
	"{{layout}}": `<p>${dimensions(TOKENS.layout)}</p>`,
};

mkdirSync(SITE_PATH, { recursive: true });
writeFileSync(
	`${SITE_PATH}index.html`,
	Object.entries(sections).reduce((html, [slot, content]) => html.replace(slot, content), TEMPLATE),
);
