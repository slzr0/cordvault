import EXTRA from "./extra-fonts.json" with { type: "json" };
import SLUGS from "./slugs.json" with { type: "json" };

const KEYS = [
  "ABCGintoNord-ExtraBold", "ggsans-Normal", "ggsans-Medium", "ggsans-Semibold",
  "ggsans-Bold", "ggsans-ExtraBold", "ggsans-NormalItalic", "ggsans-MediumItalic",
  "ggsans-SemiboldItalic", "ggsans-BoldItalic", "ggsans-ExtraBoldItalic",
  "NotoSans-Normal", "NotoSans-Medium", "NotoSans-Semibold", "NotoSans-Bold",
  "NotoSans-ExtraBold", "NotoSans-NormalItalic", "SourceCodePro-Semibold",
];

async function findTtf(name) {
  const slug = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  const pascal = name.replace(/[^A-Za-z0-9]/g, "");
  const dirs = ["ofl", "apache", "ufl"];
  const files = [
    `${pascal}-Regular.ttf`,
    `${pascal}[wght].ttf`,
    `${pascal}[wdth,wght].ttf`,
    `${pascal}[opsz,wght].ttf`,
    `${pascal}[opsz,wdth,wght].ttf`,
    `${pascal}.ttf`,
  ];
  for (const dir of dirs) {
    for (const file of files) {
      const url = `https://raw.githubusercontent.com/google/fonts/main/${dir}/${slug}/${encodeURIComponent(file)}`;
      try {
        const res = await fetch(url, { method: "HEAD" });
        if (res.ok) return url;
      } catch (e) { /* try next */ }
    }
  }
  return null;
}

export default async function handler(req, res) {
  const name = (req.query.name || SLUGS[(req.query.slug || "").toLowerCase()] || "").trim();
  if (!name) return res.status(400).json({ error: "Missing ?name=" });
  const ttf = EXTRA[name] || (await findTtf(name));
  if (!ttf) return res.status(404).json({ error: `Font not found: ${name}` });
  const main = {};
  for (const key of KEYS) main[key] = ttf;
  res.setHeader("Cache-Control", "public, max-age=86400");
  return res.status(200).json({
    spec: 1,
    name,
    description: `${name} font pack from CordVault`,
    previewText: name,
    main,
    source: `https://cordvault-six.vercel.app/fonts/${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.json`,
  });
}
