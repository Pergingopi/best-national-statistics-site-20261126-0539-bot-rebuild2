// NusaStat — data.js
// Every figure on this site lives here, with its source and reference year.
// All figures are real, published statistics; the "sumber" field of each
// series names the publisher so every page can cite it next to the number.
// Figures were checked against BPS (Badan Pusat Statistik) releases and
// the ministries that republish them, November 2026. Site metadata
// (META) sits at the end of this file, after the datasets it describes.

// One row per indicator shown on the home-page KPI strip.
export const KPI_HEADLINES = [
  { label: "Jumlah penduduk", value: "284,67 jt", note: "SUPAS 2025", href: "#/penduduk" },
  { label: "PDB (harga berlaku)", value: "Rp23.821,1 T", note: "2025", href: "#/ekonomi" },
  { label: "Pertumbuhan ekonomi", value: "5,11%", note: "2025 (y-on-y)", href: "#/ekonomi" },
  { label: "Inflasi", value: "2,92%", note: "2025 (y-on-y)", href: "#/ekonomi" },
  { label: "Penduduk miskin", value: "8,07%", note: "Maret 2026", href: "#/sosial" },
  { label: "Pengangguran (TPT)", value: "4,75%", note: "Agustus 2026", href: "#/sosial" },
  { label: "IPM", value: "76,59", note: "2026, kategori Tinggi", href: "#/sosial" },
  { label: "PDB per kapita", value: "Rp83,7 jt", note: "2025 · US$5.083,4", href: "#/ekonomi" },
];

// Population, million people. Censuses and intercensal surveys.
export const POPULATION = {
  title: "Jumlah penduduk Indonesia",
  unit: "juta jiwa",
  source: "BPS — Sensus Penduduk 2010 & 2020, SUPAS 2015 & 2025, proyeksi penduduk",
  years: [2010, 2015, 2020, 2022, 2023, 2024, 2025],
  values: [237.64, 255.18, 270.2, 275.77, 278.7, 281.6, 284.67],
  note: "Laju pertumbuhan penduduk 2020–2025: 1,08% per tahun (melambat dari 1,10% pada 2015–2020).",
};

// Generations, SUPAS 2025, million people.
export const GENERATIONS = {
  title: "Penduduk menurut generasi, 2025",
  unit: "juta jiwa",
  source: "BPS — Survei Penduduk Antar Sensus (SUPAS) 2025",
  rows: [
    { name: "Pasca-Gen Z (lahir 2013 ke atas)", value: 55.93 },
    { name: "Gen Z (1997–2012)", value: 70.98 },
    { name: "Milenial (1981–1996)", value: 69.3 },
    { name: "Gen X (1965–1980)", value: 56.08 },
    { name: "Baby Boomer (1946–1964)", value: 29.35 },
    { name: "Pra-Boomer (1945 ke bawah)", value: 3.04 },
  ],
  note: "Gen Z, Milenial, dan Pasca-Gen Z berjumlah 68,98% penduduk — mayoritas berusia 44 tahun ke bawah.",
};

// Population by island group, SUPAS 2025, million people.
export const ISLANDS = {
  title: "Penduduk menurut pulau, 2025",
  unit: "juta jiwa",
  source: "BPS — Survei Penduduk Antar Sensus (SUPAS) 2025",
  rows: [
    { name: "Jawa", value: 158.41, share: 55.65 },
    { name: "Sumatera", value: 62.32, share: 21.89 },
    { name: "Kalimantan, Sulawesi, Bali & Nusa Tenggara, Maluku & Papua", value: 63.94, share: 22.46 },
  ],
  note: "Rasio ketergantungan 2025: 45,05 — setiap 100 penduduk usia produktif menanggung 45 penduduk usia nonproduktif.",
};

// Real GDP growth, percent year-on-year.
export const GDP_GROWTH = {
  title: "Pertumbuhan ekonomi (PDB)",
  unit: "% (y-on-y)",
  source: "BPS — Berita Resmi Statistik, rilis 5 Februari 2025 & 5 Februari 2026",
  years: [2021, 2022, 2023, 2024, 2025],
  values: [3.7, 5.31, 5.05, 5.03, 5.11],
  note: "2025 tumbuh 5,11%, lebih tinggi dari 2024 (5,03%).",
};

// Nominal GDP, trillion rupiah, current prices.
export const GDP_NOMINAL = {
  title: "PDB atas dasar harga berlaku",
  unit: "Rp triliun",
  source: "BPS — Berita Resmi Statistik",
  years: [2021, 2022, 2023, 2024, 2025],
  values: [16976.7, 19588.5, 20892.4, 22139.0, 23821.1],
  note: "PDB per kapita: Rp75,0 jt (2023), Rp78,62 jt / US$4.960,33 (2024), Rp83,7 jt / US$5.083,4 (2025).",
};

// Consumer-price inflation, percent year-on-year.
export const INFLATION = {
  title: "Inflasi (IHK)",
  unit: "% (y-on-y)",
  source: "BPS — Berita Resmi Statistik",
  years: [2021, 2022, 2023, 2024, 2025],
  values: [1.87, 5.51, 2.61, 1.57, 2.92],
  note: "Inflasi 2024 sebesar 1,57% adalah yang terendah dalam seri ini; 2025 naik ke 2,92%.",
};

// Open unemployment rate, August, percent.
export const UNEMPLOYMENT = {
  title: "Tingkat pengangguran terbuka (TPT)",
  unit: "% (Agustus)",
  source: "BPS — Survei Angkatan Kerja Nasional (Sakernas) Agustus",
  years: [2021, 2022, 2023, 2024, 2025, 2026],
  values: [6.49, 5.86, 5.32, 4.91, 4.85, 4.75],
  note: "TPT Agustus 2026 sebesar 4,75%, terendah dalam seri ini.",
};

// Poverty headcount, percent of population.
export const POVERTY = {
  title: "Persentase penduduk miskin",
  unit: "% penduduk",
  source: "BPS — Survei Sosial Ekonomi Nasional (Susenas)",
  periods: ["Mar 2024", "Sep 2024", "Mar 2025", "Sep 2025", "Mar 2026"],
  values: [9.03, 8.57, 8.47, 8.25, 8.07],
  note: "Jumlah penduduk miskin: 25,22 jt (Mar 2024) → 24,06 jt (Sep 2024) → 23,85 jt (Mar 2025) → 22,93 jt (Mar 2026).",
};

// Poverty split, March 2025 and March 2026, percent.
export const POVERTY_SPLIT = {
  title: "Kemiskinan kota dan desa",
  unit: "% penduduk",
  source: "BPS — Susenas Maret 2025 & Maret 2026",
  rows: [
    { name: "Perkotaan, Mar 2025", value: 6.73 },
    { name: "Perdesaan, Mar 2025", value: 11.03 },
    { name: "Perkotaan, Mar 2026", value: 6.34 },
    { name: "Perdesaan, Mar 2026", value: 10.67 },
  ],
  note: "Garis kemiskinan: Rp609.160 per kapita per bulan (Mar 2025) dan Rp669.235 (Mar 2026). Provinsi dengan kemiskinan terendah, Mar 2025: Bali, 3,72%.",
};

// Human Development Index.
export const HDI = {
  title: "Indeks Pembangunan Manusia (IPM)",
  unit: "skala 0–100",
  source: "BPS — Berita Resmi Statistik IPM, rilis 5 November 2026",
  years: [2022, 2023, 2024, 2025, 2026],
  values: [73.77, 74.39, 75.02, 75.9, 76.59],
  note: "Kategori Tinggi sejak 2022. Dimensi 2026: umur harapan hidup 74,68 tahun; harapan lama sekolah 13,34 tahun; rata-rata lama sekolah 9,16 tahun; pengeluaran riil per kapita disesuaikan Rp13,37 juta.",
};

// Fastest-growing production sectors, 2024, percent year-on-year.
export const SECTORS = {
  title: "Lapangan usaha dengan pertumbuhan tertinggi, 2024",
  unit: "% (y-on-y)",
  source: "BPS — Berita Resmi Statistik, 5 Februari 2025",
  rows: [
    { name: "Jasa lainnya", value: 9.8 },
    { name: "Transportasi dan pergudangan", value: 8.69 },
    { name: "Penyediaan akomodasi dan makan minum", value: 8.56 },
    { name: "Industri pengolahan", value: 4.43 },
  ],
  note: "Industri pengolahan tetap lapangan usaha dengan peran dominan meski tumbuh 4,43%.",
};

// Expenditure-side growth, 2024, percent year-on-year.
export const EXPENDITURE = {
  title: "Pertumbuhan menurut pengeluaran, 2024",
  unit: "% (y-on-y)",
  source: "BPS — Berita Resmi Statistik, 5 Februari 2025",
  rows: [
    { name: "Konsumsi LNPRT", value: 12.48 },
    { name: "Konsumsi pemerintah", value: 6.61 },
    { name: "Ekspor barang dan jasa", value: 6.51 },
    { name: "Konsumsi rumah tangga", value: 4.94 },
    { name: "Investasi (PMTB)", value: 4.61 },
    { name: "Impor barang dan jasa", value: 7.95 },
  ],
  note: "Impor tumbuh 7,95% dan menjadi faktor pengurang dalam PDB menurut pengeluaran.",
};

// Gini ratio, March 2024.
export const INEQUALITY = {
  title: "Ketimpangan pengeluaran (Rasio Gini)",
  unit: "skala 0–1",
  source: "BPS — Susenas Maret 2024",
  value: 0.379,
  note: "Rasio Gini Maret 2024 sebesar 0,379, turun dari 0,414 pada 2014.",
};

// Every series in one flat list for the data explorer page.
export const INDICATOR_INDEX = [
  { indicator: "Jumlah penduduk", series: POPULATION },
  { indicator: "Pertumbuhan ekonomi (PDB)", series: GDP_GROWTH },
  { indicator: "PDB atas dasar harga berlaku", series: GDP_NOMINAL },
  { indicator: "Inflasi (IHK)", series: INFLATION },
  { indicator: "Tingkat pengangguran terbuka", series: UNEMPLOYMENT },
  { indicator: "Persentase penduduk miskin", series: POVERTY },
  { indicator: "Indeks Pembangunan Manusia", series: HDI },
];

// Sources page: what each publisher is and where the numbers came from.
export const SOURCES = [
  {
    name: "Badan Pusat Statistik (BPS)",
    role: "Sumber utama semua angka di situs ini.",
    detail:
      "Sensus Penduduk 2010 & 2020, Survei Penduduk Antar Sensus (SUPAS) 2015 & 2025, Survei Sosial Ekonomi Nasional (Susenas), Survei Angkatan Kerja Nasional (Sakernas), dan Berita Resmi Statistik PDB, inflasi, kemiskinan, pengangguran, dan IPM.",
    url: "bps.go.id",
  },
  {
    name: "Kementerian Keuangan & Kemenko Perekonomian",
    role: "Publikasi ulang rilis BPS.",
    detail:
      "Siaran pers 'Perekonomian Indonesia Tumbuh Kuat dan Stabil Sepanjang 2024' (5 Februari 2025) dan 'Perekonomian Nasional Tetap Solid Sepanjang 2024' memuat angka PDB dan PDB per kapita yang sama dengan rilis BPS.",
    url: "kemenkeu.go.id",
  },
  {
    name: "Bappenas (Komens)",
    role: "Laporan Perkembangan Ekonomi Indonesia dan Dunia.",
    detail:
      "Laporan Triwulan IV 2024 (terbit 19 April 2025) mengutip pertumbuhan 2024 sebesar 5,03% dan inflasi 2024 sebesar 1,57% dari BPS.",
    url: "bappenas.go.id",
  },
];

// Method notes shown on the sources page.
export const METHODS = [
  {
    term: "y-on-y",
    meaning: "Perbandingan terhadap periode yang sama tahun sebelumnya (year-on-year).",
  },
  {
    term: "PDB harga berlaku (ADHB)",
    meaning: "Nilai seluruh barang dan jasa akhir yang dihasilkan, dihitung dengan harga tahun berjalan.",
  },
  {
    term: "TPT",
    meaning: "Tingkat Pengangguran Terbuka: penganggur terhadap angkatan kerja, diukur tiap Agustus dan Februari.",
  },
  {
    term: "Garis kemiskinan",
    meaning: "Nilai rupiah minimum kebutuhan makanan dan non-makanan per kapita per bulan; di bawah garis ini seseorang digolongkan miskin.",
  },
  {
    term: "IPM",
    meaning: "Indeks Pembangunan Manusia: gabungan umur harapan hidup, pendidikan, dan pengeluaran riil per kapita yang disesuaikan. Di atas 70 berarti kategori Tinggi.",
  },
  {
    term: "SUPAS",
    meaning: "Survei Penduduk Antar Sensus: survei kependudukan BPS di antara dua sensus untuk memutakhirkan indikator demografi.",
  },
];

export const META = {
  siteName: "NusaStat",
  country: "Indonesia",
  updated: "26 November 2026",
  currency: "Rupiah (Rp)",
};
