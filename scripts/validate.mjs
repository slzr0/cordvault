import { readdirSync, readFileSync } from "node:fs";

let failed = false;
for (const dir of ["themes", "fonts"]) {
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".json")) continue;
    try {
      const data = JSON.parse(readFileSync(`${dir}/${file}`, "utf8"));
      if (!data.name) throw new Error("missing name");
      console.log(`ok ${dir}/${file}`);
    } catch (e) {
      failed = true;
      console.error(`FAIL ${dir}/${file}: ${e.message}`);
    }
  }
}
process.exit(failed ? 1 : 0);
