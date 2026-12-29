// Inline CSS and JS into index.html so view-source shows no clickable file links.
import { readFileSync, writeFileSync } from "node:fs";

const css = readFileSync("css/base.css", "utf8") + "\n" + readFileSync("css/catalog.css", "utf8");
const fonts = readFileSync("js/data/fonts.js", "utf8").replace("export const FONTS", "const FONTS");
const icons = readFileSync("js/icons.js", "utf8").replace("export const copyIcon", "const copyIcon");
const main = readFileSync("js/main.js", "utf8")
  .replace(/^import .*$/gm, "")
  .trim();
const js = [fonts, icons, main].join("\n");

let html = readFileSync("index.html", "utf8");
html = html.replace(/<link rel="icon"[^>]*>\n/, "");
html = html.replace(
  /<link rel="stylesheet" href="css\/base\.css">\n<link rel="stylesheet" href="css\/catalog\.css">/,
  `<style>\n${css}\n</style>`
);
html = html.replace(
  /<script type="module" src="js\/main\.js"><\/script>/,
  `<script type="module">\n${js}\n</script>`
);
// If already inlined, refresh the blocks
if (html.includes("<style>") && !html.includes('href="css/')) {
  html = html.replace(/<style>[\s\S]*?<\/style>/, `<style>\n${css}\n</style>`);
}
if (!html.includes('src="js/main.js"')) {
  html = html.replace(/<script type="module">[\s\S]*?<\/script>/, `<script type="module">\n${js}\n</script>`);
}
writeFileSync("index.html", html);
console.log("inlined", html.length, "bytes");
