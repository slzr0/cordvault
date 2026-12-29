import { FONTS } from "./data/fonts.js";
import { copyIcon } from "./icons.js";

const PER_PAGE = 15;
const _b = ["aHR0cHM6Ly9jb3JkdmF1bHQtc2l4LnZlcmNlbC5hcHA="].map((s) => atob(s))[0];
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
          `@font-face{font-family:'${f.name}';src:url('${f.url || `assets/fonts/${f.slug}${f.ext}`}');font-display:swap}`
      )
      .join("");
    document.head.appendChild(style);
  }
}

let renderToken = 0;

function showSkeleton() {
  listEl.innerHTML = Array.from({ length: PER_PAGE })
    .map(
      () => `
    <li class="skeleton-row" aria-hidden="true">
      <div class="skeleton skeleton-swatch"></div>
      <div class="item-info">
        <div class="skeleton skeleton-line wide"></div>
        <div class="skeleton skeleton-line narrow"></div>
      </div>
      <div class="skeleton skeleton-btn"></div>
    </li>`
    )
    .join("");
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
      <button class="copy" data-i="${items.indexOf(f)}">${copyIcon} Copy URL</button>
    </li>`
        )
        .join("")
    : '<li class="empty">Nothing found.</li>';
  listEl.querySelectorAll(".copy").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const f = items[Number(btn.dataset.i)];
      const u = _b + "/fonts/" + f.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".json";
      try { await navigator.clipboard.writeText(u); } catch (e) {
        const ta = document.createElement("textarea");
        ta.value = u; document.body.appendChild(ta); ta.select();
        document.execCommand("copy"); ta.remove();
      }
      const old = btn.innerHTML;
      btn.textContent = "Copied"; btn.classList.add("done");
      setTimeout(() => { btn.innerHTML = old; btn.classList.remove("done"); }, 1500);
    });
  });
  renderPagination(pages);
}

function renderPagination(pages) {
  const nums = [];
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i);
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
    <div class="page-jump">
      <span>Page</span>
      <input id="page-input" type="number" min="1" max="${pages}" value="${page}" aria-label="Page number">
      <span>of ${pages}</span>
      <button id="page-go">Go</button>
    </div>`;
  const jump = () => {
    const input = paginationEl.querySelector("#page-input");
    const target = Math.min(pages, Math.max(1, parseInt(input.value, 10) || page));
    if (target !== page) {
      page = target;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      input.value = page;
    }
  };
  paginationEl.querySelector("#page-go").addEventListener("click", jump);
  paginationEl.querySelector("#page-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") jump();
  });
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

// Discourage casual inspecting (deterrent only)
document.addEventListener("contextmenu", (e) => e.preventDefault());
document.addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  if (
    e.key === "F12" ||
    (e.ctrlKey && e.shiftKey && ["i", "j", "c"].includes(k)) ||
    (e.ctrlKey && k === "u")
  ) {
    e.preventDefault();
  }
});
