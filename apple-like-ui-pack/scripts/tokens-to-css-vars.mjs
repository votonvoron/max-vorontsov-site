import fs from "node:fs";

function toKebab(str) {
  return str.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
}

function flatten(obj, prefix = []) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    const path = [...prefix, k];
    if (v && typeof v === "object" && !Array.isArray(v)) {
      Object.assign(out, flatten(v, path));
    } else {
      out[path.join(".")] = v;
    }
  }
  return out;
}

const tokens = JSON.parse(fs.readFileSync("apple-like-ui-pack/design/tokens.json", "utf8"));

const light = {
  font: tokens.font,
  space: tokens.space,
  layout: tokens.layout,
  radius: tokens.radius,
  border: tokens.border,
  shadow: tokens.shadow,
  color: tokens.color
};

const dark = { colorDark: tokens.colorDark };

const flatLight = flatten(light);
const flatDark = flatten(dark);

function varName(key) {
  const parts = key.split(".").map(toKebab);
  return `--${parts.join("-")}`;
}

function printVars(flat) {
  return Object.entries(flat)
    .map(([k, v]) => `  ${varName(k)}: ${v};`)
    .join("\n");
}

const css = `
:root{
${printVars(flatLight)}
}

@media (prefers-color-scheme: dark){
  :root{
${printVars(flatDark)}
  }
}
`.trim();

console.log(css);
