import StyleDictionary from "style-dictionary";

const BASE_SOURCES = ["tokens/**/!(light|dark).json"];
const DART_PATH = "dart/lib/src/";
const CSS_PATH = "css/";
const JSON_PATH = "json/";

StyleDictionary.registerTransform({
	name: "dimension/flutter/double",
	type: "value",
	filter: (token) => token.$type === "dimension",
	transform: (token) => token.$value.value.toFixed(1),
});

StyleDictionary.registerTransform({
	name: "fontFamily/flutter/literal",
	type: "value",
	filter: (token) => token.$type === "fontFamily",
	transform: (token) => `'${token.$value}'`,
});

const isSemanticColor = (token) => token.filePath.endsWith("light.json") || token.filePath.endsWith("dark.json");

const dartPlatform = (className, destination, filter) => ({
	transforms: [
		"attribute/cti",
		"name/camel",
		"color/hex8flutter",
		"dimension/flutter/double",
		"fontFamily/flutter/literal",
	],
	expand: { include: ["typography"] },
	buildPath: DART_PATH,
	files: [{ destination, format: "flutter/class.dart", filter, options: { className } }],
});

const cssPlatform = (selector, destination, filter) => ({
	transformGroup: "css",
	buildPath: CSS_PATH,
	files: [{ destination, format: "css/variables", filter, options: { selector } }],
});

const jsonPlatform = (destination, filter) => ({
	transforms: ["attribute/cti", "name/kebab"],
	buildPath: JSON_PATH,
	files: [{ destination, format: "json/nested", filter }],
});

const build = (mode, platforms) =>
	new StyleDictionary({
		source: [...BASE_SOURCES, `tokens/color/${mode}.json`],
		log: { verbosity: "silent" },
		platforms,
	}).buildAllPlatforms();

await build("light", {
	dartBase: dartPlatform("DesignTokens", "design_tokens.dart", (token) => !isSemanticColor(token)),
	dartLight: dartPlatform("LightColors", "light_colors.dart", isSemanticColor),
	css: cssPlatform(":root", "tokens.css"),
	json: jsonPlatform("tokens.json"),
});
await build("dark", {
	dartDark: dartPlatform("DarkColors", "dark_colors.dart", isSemanticColor),
	css: cssPlatform('[data-theme="dark"]', "dark.css", isSemanticColor),
	json: jsonPlatform("dark.json", isSemanticColor),
});
