const ALIAS = /\{([a-z0-9.-]+)\}/g;

export const replaceAliases = (svg, toValue) => svg.replace(ALIAS, (_, path) => toValue(path.split(".")));
