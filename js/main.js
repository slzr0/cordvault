import { FONTS } from "./data/fonts.js";
import { copyIcon } from "./icons.js";
import { bindCopyButtons } from "./copy.js";

const PER_PAGE = 15;
const BASE = "https://cordvault-six.vercel.app";
let page = 1;
let category = "All";
let query = "";

const listEl = document.getElementById("font-list");
const paginationEl = document.getElementById("pagination");
const searchEl = document.getElementById("font-search");

function filtered() {
  return FONTS.filter(
    (f) =>
      (category === "All" || f.category === category) &&
      f.name.toLowerCase().includes(query)
  );
}

function loadPreviews(items) {
  document.querySelectorAll(".preview-fonts").forEach((el) => el.remove());
  const google = items.filter((f) => !f.source);
  if (google.length) {
    const link = document.createElement("link");
    link.className = "preview-fonts";
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?" +
      google.map((f) => "family=" + f.name.replace(/ /g, "+")).join("&") +
      "&display=swap";
    document.head.appendChild(link);
  }
  for (const f of items.filter((x) => x.source === "fontsource")) {
    const link = document.createElement("link");
    link.className = "preview-fonts";
    link.rel = "stylesheet";
    link.href = `https://cdn.jsdelivr.net/fontsource/css/${f.id}@latest/index.css`;
    document.head.appendChild(link);
  }
  const share = items.filter((x) => x.source === "fontshare");
  if (share.length) {
    const style = document.createElement("style");
    style.className = "preview-fonts";
    style.textContent = share
      .map(
        (f) =>
          `@font-face{font-family:'${f.name}';src:url('assets/fonts/${f.slug}${f.ext}');font-display:swap}`
      )
      .join("");
    document.head.appendChild(style);
  }
}

async function render() {
  const token = ++renderToken;
  showSkeleton();
  const items = filtered();
  const pages = Math.max(1, Math.ceil(items.length / PER_PAGE));
  if (page > pages) page = pages;
  const slice = items.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  loadPreviews(slice);
  await Promise.race([
    document.fonts.ready,
    new Promise((r) => setTimeout(r, 700)),
  ]);
  if (token !== renderToken) return;
  listEl.innerHTML = slice.length
    ? slice
        .map(
          (f) => `
    <li>
      <div class="swatch" style="background:#16161f;font-family:'${f.name}',sans-serif">Aa</div>
      <div class="item-info">
        <h3 style="font-family:'${f.name}',sans-serif">${f.name}</h3>
        <p>${f.category}</p>
      </div>
      <button class="copy" data-url="${BASE}/api/font?name=${encodeURIComponent(f.name)}">${copyIcon} Copy URL</button>
    </li>`
        )
        .join("")
    : '<li class="empty">Nothing found.</li>';
  bindCopyButtons(listEl);
  renderPagination(pages);
}

function renderPagination(pages) {
  const nums = [];
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || Math.abs(i - page) <= 2) nums.push(i);
    else if (nums[nums.length - 1] !== "...") nums.push("...");
  }
  const chevL = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>';
  const chevR = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';
  paginationEl.innerHTML = `
    <div class="page-bar">
      <button class="page-nav" ${page === 1 ? "disabled" : ""} data-page="${page - 1}">${chevL} Prev</button>
      <div class="page-nums">
        ${nums
          .map((n) =>
            n === "..."
              ? '<span class="dots">\u2026</span>'
              : `<button data-page="${n}" class="${n === page ? "active" : ""}">${n}</button>`
          )
          .join("")}
      </div>
      <button class="page-nav" ${page === pages ? "disabled" : ""} data-page="${page + 1}">Next ${chevR}</button>
    </div>
    <p class="page-info">Page ${page} of ${pages}</p>`;
  paginationEl.querySelectorAll("button[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      page = Number(btn.dataset.page);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

searchEl.addEventListener("input", () => {
  query = searchEl.value.trim().toLowerCase();
  page = 1;
  render();
});

render();
