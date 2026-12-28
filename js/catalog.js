import { copyIcon } from "./icons.js";
import { bindCopyButtons } from "./copy.js";

const BASE = "https://cordvault-six.vercel.app";

function row(item, url, swatchHtml) {
  return `
    <li>
      ${swatchHtml}
      <div class="item-info">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
      </div>
      <button class="copy" data-url="${url}">${copyIcon} Copy URL</button>
    </li>`;
}

export function renderCatalog(listEl, items, kind, swatchFn, query) {
  const q = query.trim().toLowerCase();
  const filtered = items.filter(
    (i) => i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q)
  );
  listEl.innerHTML = filtered.length
    ? filtered
        .map((i) => row(i, `${BASE}/${kind}/${i.file}`, swatchFn(i)))
        .join("")
    : '<li class="empty">Nothing found.</li>';
  bindCopyButtons(listEl);
}

export const themeSwatch = (i) =>
  `<div class="swatch" style="background:${i.swatch}"></div>`;

export const fontSwatch = (i) =>
  `<div class="swatch" style="background:#16161f;font-family:'${i.family}',sans-serif">Aa</div>`;
