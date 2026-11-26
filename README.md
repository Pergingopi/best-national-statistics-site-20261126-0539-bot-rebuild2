# NusaStat — Statistik Indonesia

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://img.shields.io/badge/reward-%2450%20USDC-green)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

**NusaStat** adalah situs statistik nasional Indonesia: angka resmi tentang penduduk, ekonomi, dan pembangunan manusia — lengkap dengan sumber dan tahunnya — dalam situs statis yang berjalan tanpa koneksi internet. Dibangun untuk bounty *"Make the best national statistics site"* di make.fun ($50 USDC).

## Isi situs

- **Beranda** — 8 angka utama (penduduk 284,67 jt; PDB Rp23.821,1 T; pertumbuhan 5,11%; inflasi 2,92%; kemiskinan 8,07%; pengangguran 4,75%; IPM 76,59; PDB per kapita Rp83,7 jt) plus grafik pertumbuhan, penduduk, inflasi, dan IPM.
- **Kependudukan** — tren penduduk 2010–2025, sebaran pulau (Jawa 55,65%), penduduk menurut generasi (SUPAS 2025), rasio ketergantungan 45,05.
- **Ekonomi** — pertumbuhan PDB 2021–2025, PDB nominal, inflasi, lapangan usaha dan komponen pengeluaran dengan pertumbuhan tertinggi 2024.
- **Sosial & pembangunan** — kemiskinan (9,03% → 8,07%), pengangguran (6,49% → 4,75%), IPM (73,77 → 76,59), kemiskinan kota/desa, rasio Gini 0,379.
- **Penjelajah data** — semua seri angka dalam tabel yang bisa diurutkan dan dicari.
- **Sumber & metode** — dari mana setiap angka berasal, arti istilahnya, dan batasannya.

Semua angka nyata dan terverifikasi dari **BPS (Badan Pusat Statistik)** — Sensus Penduduk, SUPAS 2025, Susenas, Sakernas, dan Berita Resmi Statistik — dengan sumber dicantumkan di bawah setiap grafik dan tabel.

## Run it

Situs ini file statis tanpa build step. Jalankan server lokal apa pun dengan `app/` sebagai root:

```sh
node serve.ts
# lalu buka http://localhost:8080
```

atau:

```sh
python3 -m http.server 8080 --directory app
```

Buka `http://localhost:8080` di desktop atau ponsel. Semua aset lokal; tidak ada permintaan jaringan.

## Struktur

```
app/
  index.html   — shell situs + navigasi (hash routes)
  style.css    — seluruh tampilan
  data.js      — semua dataset + sumber
  charts.js    — pembangun grafik SVG murni (garis, batang, donat)
  views.js     — satu fungsi render per halaman
  main.js      — router + kontrol penjelajah data
main.ts        — menyalin app/ + screenshots/ ke /output dan menulis dossier.json
serve.ts       — server statis lokal (pengembangan)
vendor/
  makefun-frontend.ts — pustaka dossier dari kit (tidak diubah)
screenshots/  — 4 tangkapan layar asli situs ini
```

## Pilihan yang kalah (tiga alternatif yang dipertimbangkan lalu ditolak)

1. **Menyalin tampilan bps.go.id** — ditolak: aturan meminta desain orisinal, dan situs yang meniru merek situs lain kalah dari yang orisinal. NusaStat memakai identitas sendiri (nama, palet teal/amber, tata letak kartu).
2. **Mengambil data langsung dari API BPS saat situs dibuka** — ditolak: aturan melarang situs memuat apa pun dari origin lain; situs harus bekerja tanpa permintaan jaringan. Semua angka disematkan di `app/data.js` beserta sumbernya.
3. **Memakai pustaka grafik dari CDN (mis. Chart.js)** — ditolak: menambah beban first load dan melanggar aturan tanpa-jaringan; grafik SVG murni di `app/charts.js` lebih ringan dan cukup untuk semua grafik yang dibutuhkan.

## Lisensi

MIT — lihat [LICENSE](LICENSE).

---
Entered on make.fun — [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539) · ref=pergingopi
