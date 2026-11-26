// NusaStat — views.js
// One render function per page. Each page is plain HTML built from the
// datasets in data.js, the SVG builders in charts.js, and the shared
// sections in sections.js; the router in main.js drops the returned
// string into <main> and wires the controls. PAGE_ROUTES maps each hash
// path to its renderer and sits right after the imports, up top.

import {
  POPULATION, GENERATIONS, ISLANDS, GDP_GROWTH, GDP_NOMINAL,
  INFLATION, UNEMPLOYMENT, POVERTY, POVERTY_SPLIT, HDI, SECTORS,
  EXPENDITURE, INEQUALITY, INDICATOR_INDEX, SOURCES, METHODS,
} from "./data.js";
import { lineSvg, barSvg, hbarSvg, donutSvg } from "./charts.js";
import { kpiStrip, chartCard, sourceLine } from "./sections.js";
import { escapeHtml } from "./format.js";

export const PAGE_ROUTES = {
  "/": renderHome,
  "/penduduk": renderPenduduk,
  "/ekonomi": renderEkonomi,
  "/sosial": renderSosial,
  "/data": renderData,
  "/sumber": renderSumber,
};

export function renderHome() {
  return `
  <section class="hero">
    <p class="eyebrow">Statistik resmi Indonesia · diperbarui 26 November 2026</p>
    <h1>Indonesia dalam angka, dijelaskan dengan jernih.</h1>
    <p class="lede">NusaStat mengumpulkan angka-angka resmi tentang penduduk, ekonomi, dan
    pembangunan manusia Indonesia — lengkap dengan sumber dan tahunnya — supaya
    siapa pun bisa memeriksa, membandingkan, dan memahami arah negeri ini.</p>
    <nav class="hero-links" aria-label="Jelajahi">
      <a class="btn" href="#/penduduk">Kependudukan</a>
      <a class="btn" href="#/ekonomi">Ekonomi</a>
      <a class="btn" href="#/sosial">Sosial &amp; pembangunan</a>
      <a class="btn ghost" href="#/data">Penjelajah data</a>
    </nav>
  </section>
  ${kpiStrip()}
  <section class="grid-2">
    ${chartCard("Pertumbuhan ekonomi, 2021–2025",
      lineSvg({ labels: GDP_GROWTH.years, values: GDP_GROWTH.values, unit: "%" }),
      GDP_GROWTH.note)}
    ${chartCard("Jumlah penduduk, 2010–2025",
      lineSvg({ labels: POPULATION.years, values: POPULATION.values, unit: "juta jiwa", color: "#3d7ea6" }),
      POPULATION.note)}
  </section>
  <section class="grid-2">
    ${chartCard("Inflasi, 2021–2025",
      barSvg({ labels: INFLATION.years, values: INFLATION.values, unit: "%" }),
      INFLATION.note)}
    ${chartCard("Indeks Pembangunan Manusia, 2022–2026",
      lineSvg({ labels: HDI.years, values: HDI.values, unit: "skala 0–100", color: "#7a5ea8" }),
      HDI.note)}
  </section>
  <section class="card explainer">
    <h2>Apa yang berubah tahun ini?</h2>
    <ul>
      <li><strong>Ekonomi tumbuh 5,11% pada 2025</strong>, naik dari 5,03% pada 2024; PDB menembus Rp23.821,1 triliun dan PDB per kapita Rp83,7 juta.</li>
      <li><strong>Kemiskinan turun ke 8,07%</strong> pada Maret 2026 — 22,93 juta orang, berkurang 920 ribu orang dalam setahun.</li>
      <li><strong>IPM mencapai 76,59 pada 2026</strong>, naik 0,69 poin; umur harapan hidup 74,68 tahun.</li>
      <li><strong>Pengangguran 4,75%</strong> pada Agustus 2026, terendah dalam enam tahun terakhir.</li>
      <li><strong>Penduduk 284,67 juta jiwa</strong> (SUPAS 2025); 68,98% di antaranya Gen Z, Milenial, dan Pasca-Gen Z.</li>
    </ul>
    <p class="source">Sumber: BPS — Berita Resmi Statistik dan SUPAS 2025. Rincian dan seri lengkap ada di halaman masing-masing.</p>
  </section>`;
}

export function renderPenduduk() {
  return `
  <section class="page-head">
    <p class="eyebrow"><a href="#/">Beranda</a> / Kependudukan</p>
    <h1>Kependudukan</h1>
    <p class="lede">Siapa penduduk Indonesia, di mana mereka tinggal, dan bagaimana
    komposisinya berubah.</p>
  </section>
  <section class="grid-2">
    ${chartCard(POPULATION.title,
      lineSvg({ labels: POPULATION.years, values: POPULATION.values, unit: "juta jiwa", color: "#3d7ea6" }),
      POPULATION.note)}
    ${chartCard(ISLANDS.title,
      donutSvg({ rows: ISLANDS.rows, center: "284,67" }),
      ISLANDS.note)}
  </section>
  <section class="grid-2">
    ${chartCard(GENERATIONS.title,
      hbarSvg({ rows: GENERATIONS.rows, unit: "juta jiwa", color: "#7a5ea8", height: 260 }),
      GENERATIONS.note)}
    <article class="card">
      <h3>Angka kunci kependudukan</h3>
      <dl class="facts">
        <div><dt>Jumlah penduduk 2025</dt><dd>284,67 juta jiwa</dd></div>
        <div><dt>Laju pertumbuhan 2020–2025</dt><dd>1,08% per tahun</dd></div>
        <div><dt>Di Pulau Jawa</dt><dd>158,41 juta jiwa (55,65%)</dd></div>
        <div><dt>Di Pulau Sumatera</dt><dd>62,32 juta jiwa (21,89%)</dd></div>
        <div><dt>Rasio ketergantungan</dt><dd>45,05</dd></div>
        <div><dt>Generasi terbesar</dt><dd>Gen Z — 70,98 juta jiwa</dd></div>
      </dl>
      <p class="card-note">Bonus demografi masih berjalan, tetapi proporsi lansia sudah di atas 10% (11,97%) — Indonesia memasuki fase penuaan penduduk.</p>
    </article>
  </section>
  ${sourceLine(POPULATION.source + ". " + GENERATIONS.source + ".")}
  <p><a class="btn ghost" href="#/data">Lihat semua seri kependudukan di Penjelajah data →</a></p>`;
}

export function renderEkonomi() {
  return `
  <section class="page-head">
    <p class="eyebrow"><a href="#/">Beranda</a> / Ekonomi</p>
    <h1>Ekonomi</h1>
    <p class="lede">Seberapa besar ekonomi Indonesia, seberapa cepat ia tumbuh, dan dari mana
    pertumbuhan itu datang.</p>
  </section>
  <section class="grid-2">
    ${chartCard(GDP_GROWTH.title,
      lineSvg({ labels: GDP_GROWTH.years, values: GDP_GROWTH.values, unit: "%" }),
      GDP_GROWTH.note)}
    ${chartCard(GDP_NOMINAL.title,
      barSvg({ labels: GDP_NOMINAL.years, values: GDP_NOMINAL.values, unit: "Rp triliun", color: "#0e6b5c" }),
      GDP_NOMINAL.note)}
  </section>
  <section class="grid-2">
    ${chartCard(INFLATION.title,
      barSvg({ labels: INFLATION.years, values: INFLATION.values, unit: "%", color: "#b5543f" }),
      INFLATION.note)}
    ${chartCard(SECTORS.title,
      hbarSvg({ rows: SECTORS.rows, unit: "%", color: "#c98a1b", height: 220 }),
      SECTORS.note)}
  </section>
  <section class="grid-2">
    ${chartCard(EXPENDITURE.title,
      hbarSvg({ rows: EXPENDITURE.rows, unit: "%", color: "#3d7ea6", height: 260 }),
      EXPENDITURE.note)}
    <article class="card">
      <h3>Angka kunci ekonomi</h3>
      <dl class="facts">
        <div><dt>PDB 2025</dt><dd>Rp23.821,1 triliun</dd></div>
        <div><dt>PDB 2024</dt><dd>Rp22.139,0 triliun</dd></div>
        <div><dt>Pertumbuhan 2025</dt><dd>5,11% (y-on-y)</dd></div>
        <div><dt>PDB per kapita 2025</dt><dd>Rp83,7 juta · US$5.083,4</dd></div>
        <div><dt>Inflasi 2025</dt><dd>2,92% (y-on-y)</dd></div>
        <div><dt>Inflasi 2024</dt><dd>1,57% — terendah dalam seri</dd></div>
      </dl>
      <p class="card-note">Dari sisi pengeluaran, konsumsi rumah tangga tumbuh 4,94% pada 2024 dan investasi (PMTB) 4,61%; ekspor tumbuh 6,51%.</p>
    </article>
  </section>
  ${sourceLine(GDP_GROWTH.source + ". " + INFLATION.source + ".")}
  <p><a class="btn ghost" href="#/data">Lihat semua seri ekonomi di Penjelajah data →</a></p>`;
}

export function renderSosial() {
  return `
  <section class="page-head">
    <p class="eyebrow"><a href="#/">Beranda</a> / Sosial &amp; pembangunan</p>
    <h1>Sosial &amp; pembangunan</h1>
    <p class="lede">Apakah hidup membaik? Kemiskinan, pekerjaan, ketimpangan, dan kualitas
    hidup manusia.</p>
  </section>
  <section class="grid-2">
    ${chartCard(POVERTY.title,
      lineSvg({ labels: POVERTY.periods, values: POVERTY.values, unit: "%", color: "#b5543f" }),
      POVERTY.note)}
    ${chartCard(UNEMPLOYMENT.title,
      lineSvg({ labels: UNEMPLOYMENT.years, values: UNEMPLOYMENT.values, unit: "%", color: "#0e6b5c" }),
      UNEMPLOYMENT.note)}
  </section>
  <section class="grid-2">
    ${chartCard(HDI.title,
      barSvg({ labels: HDI.years, values: HDI.values, unit: "skala 0–100", color: "#7a5ea8" }),
      HDI.note)}
    ${chartCard(POVERTY_SPLIT.title,
      hbarSvg({ rows: POVERTY_SPLIT.rows, unit: "%", color: "#b5543f", height: 220 }),
      POVERTY_SPLIT.note)}
  </section>
  <section class="grid-2">
    <article class="card">
      <h3>Angka kunci pembangunan manusia</h3>
      <dl class="facts">
        <div><dt>IPM 2026</dt><dd>76,59 (kategori Tinggi)</dd></div>
        <div><dt>Umur harapan hidup 2026</dt><dd>74,68 tahun</dd></div>
        <div><dt>Harapan lama sekolah 2026</dt><dd>13,34 tahun</dd></div>
        <div><dt>Rata-rata lama sekolah 2026</dt><dd>9,16 tahun</dd></div>
        <div><dt>Pengeluaran riil per kapita 2026</dt><dd>Rp13,37 juta (disesuaikan)</dd></div>
        <div><dt>Rasio Gini, Mar 2024</dt><dd>0,379</dd></div>
      </dl>
      <p class="card-note">${escapeHtml(INEQUALITY.note)}</p>
    </article>
    <article class="card">
      <h3>Membaca angka kemiskinan</h3>
      <p>Persentase penduduk miskin turun dalam lima pengukuran Susenas berturut-turut:
      9,03% (Mar 2024) → 8,57% (Sep 2024) → 8,47% (Mar 2025) → 8,25% (Sep 2025) →
      8,07% (Mar 2026). Penurunan terkonsentrasi di perkotaan; kemiskinan perdesaan
      (10,67% pada Mar 2026) masih hampir dua kali lipat perkotaan (6,34%).</p>
      <p>Sebagai perbandingan, Bank Dunia dengan ambang negara berpendapatan menengah-atas
      (US$6,85 PPP per hari) menghitung 60,3% penduduk Indonesia di bawah garisnya —
      ukuran yang berbeda dari garis kemiskinan nasional BPS, jadi keduanya tidak
      bisa dibandingkan langsung.</p>
      <p class="card-note">Sumber: BPS, Susenas; Bank Dunia, Macro Poverty Outlook, April 2025.</p>
    </article>
  </section>
  ${sourceLine(POVERTY.source + ". " + UNEMPLOYMENT.source + ". " + HDI.source + ".")}
  <p><a class="btn ghost" href="#/data">Lihat semua seri sosial di Penjelajah data →</a></p>`;
}

// The explorer: every series as a sortable table, filterable by keyword.
export function renderData() {
  const options = INDICATOR_INDEX.map((s, i) =>
    `<option value="${i}">${escapeHtml(s.indicator)}</option>`).join("");
  return `
  <section class="page-head">
    <p class="eyebrow"><a href="#/">Beranda</a> / Penjelajah data</p>
    <h1>Penjelajah data</h1>
    <p class="lede">Semua seri angka di situs ini dalam satu tempat. Pilih indikator, urutkan
    tabelnya, atau cari berdasarkan kata kunci.</p>
  </section>
  <section class="card controls">
    <label for="series-pick">Indikator
      <select id="series-pick">${options}</select>
    </label>
    <label for="series-search">Cari indikator
      <input id="series-search" type="search" placeholder="mis. inflasi, penduduk, IPM…" autocomplete="off">
    </label>
    <p class="hint">Klik judul kolom untuk mengurutkan naik atau turun. Tabel menampilkan nilai apa adanya dari sumbernya.</p>
  </section>
  <section class="card">
    <h2 id="series-title"></h2>
    <div class="table-wrap"><table id="series-table" class="data-table"></table></div>
    <p class="source" id="series-source"></p>
    <p class="card-note" id="series-note"></p>
  </section>
  <section class="card">
    <h2>Semua indikator</h2>
    <ul class="series-list" id="series-list"></ul>
  </section>`;
}

// Shapes one series for the explorer table; main.js renders the rows.
export function shapeSeries(series) {
  const labels = series.years || series.periods;
  const rows = labels.map((label, i) => ({ label, value: series.values[i] }));
  return { title: series.title, source: series.source, note: series.note || "", rows };
}

export function renderSumber() {
  const srcCards = SOURCES.map((s) =>
    `<article class="card"><h3>${escapeHtml(s.name)}</h3><p><strong>${escapeHtml(s.role)}</strong></p>` +
    `<p>${escapeHtml(s.detail)}</p><p class="source">Situs: ${escapeHtml(s.url)}</p></article>`).join("");
  const methodRows = METHODS.map((m) =>
    `<div><dt>${escapeHtml(m.term)}</dt><dd>${escapeHtml(m.meaning)}</dd></div>`).join("");
  return `
  <section class="page-head">
    <p class="eyebrow"><a href="#/">Beranda</a> / Sumber &amp; metode</p>
    <h1>Sumber &amp; metode</h1>
    <p class="lede">Dari mana setiap angka berasal, apa artinya, dan apa batasnya.</p>
  </section>
  <section class="grid-2">${srcCards}</section>
  <section class="card">
    <h2>Istilah yang dipakai di situs ini</h2>
    <dl class="facts">${methodRows}</dl>
  </section>
  <section class="card">
    <h2>Catatan &amp; batasan</h2>
    <ul>
      <li>NusaStat adalah situs independen dan <strong>bukan</strong> situs resmi BPS atau pemerintah. Angka-angkanya dikutip dari publikasi resmi yang tercantum di setiap grafik dan tabel.</li>
      <li>Angka dibulatkan seperti pada sumbernya; jumlah komponen bisa berbeda 0,01 dari total karena pembulatan.</li>
      <li>Data terakhir diperiksa pada 26 November 2026. Rilis BPS berikutnya dapat merevisi angka — periksa tanggal pada setiap halaman sebelum mengutip.</li>
      <li>Tidak ada data yang diambil dari internet saat situs dibuka: semua angka tersimpan di file situs ini, sehingga situs tetap berfungsi tanpa koneksi.</li>
    </ul>
  </section>`;
}
