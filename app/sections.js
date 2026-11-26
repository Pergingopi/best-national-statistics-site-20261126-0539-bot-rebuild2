// NusaStat — sections.js
// Shared page furniture: the KPI strip of headline numbers, the card that
// wraps a chart, and the "Sumber: ..." line that sits under every figure
// so no number on the site ever stands without its source. The three
// helpers are listed source-first here: citation, card, strip.

import { KPI_HEADLINES } from "./data.js";
import { escapeHtml } from "./format.js";

export function sourceLine(source) {
  return `<p class="source">Sumber: ${escapeHtml(source)}</p>`;
}

export function chartCard(title, body, note) {
  return (
    `<article class="card chart-card"><h3>${escapeHtml(title)}</h3>${body}` +
    (note ? `<p class="card-note">${escapeHtml(note)}</p>` : "") +
    `</article>`
  );
}

export function kpiStrip() {
  const cards = KPI_HEADLINES.map(
    (h) =>
      `<a class="kpi" href="${h.href}"><span class="kpi-value">${escapeHtml(h.value)}</span>` +
      `<span class="kpi-label">${escapeHtml(h.label)}</span><span class="kpi-note">${escapeHtml(h.note)}</span></a>`,
  ).join("");
  return `<section class="kpis" aria-label="Angka utama">${cards}</section>`;
}
