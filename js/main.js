import { FONTS } from "./data/fonts.js";
import { copyIcon } from "./icons.js";
import { bindCopyButtons } from "./copy.js";

const PER_PAGE = 12;
const BASE = "https://cordvault-six.vercel.app";
let page = 1;
let category = "All";
let query = "";

const listEl = document.getElementById("font-list");
const paginationEl = document.getElementById("pagination");
const searchEl = document.getElementById("font-search");
document.getElementById("font-count").textContent = FONTS.length.toLocaleString();

function filtered() {
  return FONTS.filter(
    (f) =>
      (category === "All" || f.category === category) &&
      f.name.toLowerCase().includes(query)
  );
}

function loadPreviews(items) {
  const id = "preview-fonts";
  document.getElementById(id)?.remove();
  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href =
    "https://fonts.googleapis.com/css2?" +
    items.map((f) => "family=" + f.name.replace(/ /g, "+")).join("&") +
    "&display=swap";
  document.head.appendChild(link);
}

function render() {
  const items = filtered();
  const pages = Math.max(1, Math.ceil(items.length / PER_PAGE));
  if (page > pages) page = pages;
  const slice = items.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  loadPreviews(slice);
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
  paginationEl.innerHTML = `
    <button ${page === 1 ? "disabled" : ""} data-page="${page - 1}">&larr; Prev</button>
    ${nums
      .map((n) =>
        n === "..."
          ? '<span class="dots">...</span>'
          : `<button data-page="${n}" class="${n === page ? "active" : ""}">${n}</button>`
      )
      .join("")}
    <button ${page === pages ? "disabled" : ""} data-page="${page + 1}">Next &rarr;</button>`;
  paginationEl.querySelectorAll("button[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      page = Number(btn.dataset.page);
      render();
      document.getElementById("fonts").scrollIntoView({ behavior: "smooth" });
    });
  });
}

searchEl.addEventListener("input", () => {
  query = searchEl.value.trim().toLowerCase();
  page = 1;
  render();
});

document.querySelectorAll("#category-tabs button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#category-tabs button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    category = btn.dataset.cat;
    page = 1;
    render();
  });
});

render();
