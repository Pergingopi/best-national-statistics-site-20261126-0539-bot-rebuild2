// NusaStat — main.js
// Hash router plus the data explorer's controls. No framework, no
// network: every page renders from the local datasets in data.js, and
// the explorer only re-sorts and re-filters rows that are already here.
// wireExplorer() is defined before the renderers it calls; all of them
// are function declarations, so order here is reading order only.

import { PAGE_ROUTES, shapeSeries } from "./views.js";
import { INDICATOR_INDEX } from "./data.js";
import { formatNumber } from "./format.js";

const app = document.getElementById("app");
const navLinks = [...document.querySelectorAll(".site-nav a")];

// Explorer state: which series is on show, and the table sort direction.
let selected = 0;
let ascending = true;

function wireExplorer() {
  ascending = true;
  showSeriesTable(0);
  showSeriesIndex();
  document.getElementById("series-pick").addEventListener("change", (e) => {
    showSeriesTable(Number(e.target.value));
  });
  document.getElementById("series-search").addEventListener("input", (e) => {
    showSeriesIndex(e.target.value);
  });
}

// Render the current hash route, falling back to home for unknown routes.
function renderRoute() {
  const path = location.hash.replace(/^#/, "") || "/";
  const view = PAGE_ROUTES[path] || PAGE_ROUTES["/"];
  app.innerHTML = view();
  navLinks.forEach((a) => {
    const target = a.getAttribute("href").replace(/^#/, "") || "/";
    const current = target === path;
    a.classList.toggle("active", current);
    if (current) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (path === "/data") wireExplorer();
  window.scrollTo(0, 0);
}

// Fill the explorer table with one series; the value header flips the sort.
function showSeriesTable(index) {
  selected = index;
  const entry = INDICATOR_INDEX[index];
  const { source, note, rows } = shapeSeries(entry.series);
  document.getElementById("series-title").textContent = entry.indicator;
  document.getElementById("series-source").textContent = "Sumber: " + source;
  document.getElementById("series-note").textContent = note;
  const table = document.getElementById("series-table");
  const ordered = [...rows].sort((a, b) =>
    ascending ? a.value - b.value : b.value - a.value);
  const arrow = ascending ? " ▲" : " ▼";
  table.innerHTML =
    `<thead><tr><th scope="col">Periode</th>` +
    `<th scope="col" id="sort-value" tabindex="0">Nilai (${entry.series.unit})${arrow}</th></tr></thead>` +
    "<tbody>" + ordered.map((r) =>
      `<tr><th scope="row">${r.label}</th><td>${formatNumber(r.value)}</td></tr>`).join("") + "</tbody>";
  const header = document.getElementById("sort-value");
  const flip = () => { ascending = !ascending; showSeriesTable(selected); };
  header.addEventListener("click", flip);
  header.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
  });
}

// List every series below the table; picking one opens it above.
function showSeriesIndex(filter = "") {
  const list = document.getElementById("series-list");
  const needle = filter.trim().toLowerCase();
  const items = INDICATOR_INDEX.map((s, i) => ({ s, i }))
    .filter(({ s }) => !needle || s.indicator.toLowerCase().includes(needle));
  list.innerHTML = items.length
    ? items.map(({ s, i }) =>
      `<li><button type="button" data-index="${i}">${s.indicator} <span>· ${s.series.unit}</span></button></li>`).join("")
    : `<li class="empty">Tidak ada indikator yang cocok dengan “${filter}”.</li>`;
  list.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
    const pick = document.getElementById("series-pick");
    pick.value = b.dataset.index;
    showSeriesTable(Number(b.dataset.index));
  }));
}

window.addEventListener("hashchange", renderRoute);
renderRoute();
