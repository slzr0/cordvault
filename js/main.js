import { THEMES } from "./data/themes.js";
import { FONTS } from "./data/fonts.js";
import { renderCatalog, themeSwatch, fontSwatch } from "./catalog.js";

// Load preview fonts
const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href =
  "https://fonts.googleapis.com/css2?" +
  FONTS.map((f) => "family=" + f.family.replace(/ /g, "+") + ":wght@600").join("&") +
  "&display=swap";
document.head.appendChild(fontLink);

const themeList = document.getElementById("theme-list");
const fontList = document.getElementById("font-list");
const themeSearch = document.getElementById("theme-search");
const fontSearch = document.getElementById("font-search");

renderCatalog(themeList, THEMES, "themes", themeSwatch, "");
renderCatalog(fontList, FONTS, "fonts", fontSwatch, "");

themeSearch.addEventListener("input", () =>
  renderCatalog(themeList, THEMES, "themes", themeSwatch, themeSearch.value)
);
fontSearch.addEventListener("input", () =>
  renderCatalog(fontList, FONTS, "fonts", fontSwatch, fontSearch.value)
);
