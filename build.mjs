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

StyleDictionary.registerTransform({
	name: "duration/flutter/literal",
	type: "value",
	filter: (token) => token.$type === "duration",
	transform: (token) => `Duration(milliseconds: ${token.$value.value})`,
});

StyleDictionary.registerTransform({
	name: "cubicBezier/flutter/literal",
	type: "value",
	filter: (token) => token.$type === "cubicBezier",
	transform: (token) => `Cubic(${token.$value.join(", ")})`,
});

StyleDictionary.registerTransform({
	name: "shadow/flutter/literal",
	type: "value",
	transitive: true,
	filter: (token) => token.$type === "shadow",
	transform: ({ $value: { color, offsetX, offsetY, blur } }) =>
		`BoxShadow(color: ${color}, offset: Offset(${offsetX.value}, ${offsetY.value}), blurRadius: ${blur.value})`,
});

StyleDictionary.registerFormat({
	name: "flutter/class.dart/import",
	format: async (args) =>
		(await StyleDictionary.hooks.formats["flutter/class.dart"](args)).replace(
			"import 'dart:ui';",
			`import 'dart:ui';\n\nimport 'package:flutter/${args.options.flutterLibrary}.dart';`,
		),
});

const isThemed = (token) => token.filePath.endsWith("light.json") || token.filePath.endsWith("dark.json");
const isShadow = (token) => token.$type === "shadow";
const isThemedColor = (token) => isThemed(token) && !isShadow(token);
const isThemedShadow = (token) => isThemed(token) && isShadow(token);

const dartPlatform = (className, destination, filter, flutterLibrary) => ({
	transforms: [
		"attribute/cti",
		"name/camel",
		"color/hex8flutter",
		"dimension/flutter/double",
		"fontFamily/flutter/literal",
		"duration/flutter/literal",
		"cubicBezier/flutter/literal",
		"shadow/flutter/literal",
	],
	expand: { include: ["typography"] },
	buildPath: DART_PATH,
	files: [
		{
			destination,
			format: flutterLibrary ? "flutter/class.dart/import" : "flutter/class.dart",
			filter,
			options: { className, flutterLibrary },
		},
	],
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
		source: [...BASE_SOURCES, `tokens/**/${mode}.json`],
		log: { verbosity: "silent" },
		platforms,
	}).buildAllPlatforms();

await build("light", {
	dartBase: dartPlatform("DesignTokens", "design_tokens.dart", (token) => !isThemed(token), "animation"),
	dartLight: dartPlatform("LightColors", "light_colors.dart", isThemedColor),
	dartLightShadows: dartPlatform("LightShadows", "light_shadows.dart", isThemedShadow, "painting"),
	css: cssPlatform(":root", "tokens.css"),
	json: jsonPlatform("tokens.json"),
});
await build("dark", {
	dartDark: dartPlatform("DarkColors", "dark_colors.dart", isThemedColor),
	dartDarkShadows: dartPlatform("DarkShadows", "dark_shadows.dart", isThemedShadow, "painting"),
	css: cssPlatform('[data-theme="dark"]', "dark.css", isThemed),
	json: jsonPlatform("dark.json", isThemed),
});
