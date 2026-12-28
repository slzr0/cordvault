import { readdirSync, writeFileSync } from "node:fs";

const catalog = {
  themes: readdirSync("themes").filter((f) => f.endsWith(".json")),
  fonts: readdirSync("fonts").filter((f) => f.endsWith(".json")),
};
writeFileSync("catalog.json", JSON.stringify(catalog, null, 2));
console.log("catalog.json written", catalog);
