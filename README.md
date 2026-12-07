# Warung — Kasir & Rekap (PWA)

Versi app Warung yang bisa di-install di HP Android (Chrome) dan jalan offline.
Semua path relatif, jadi aman ditaruh di sub-path GitHub Pages, misal `https://<user>.github.io/warung/`.

## Isi folder
- `index.html` — app-nya (UI v3 + manifest, service worker, toast update, tombol Install)
- `manifest.webmanifest` — info PWA (nama, ikon, warna)
- `sw.js` — service worker: cache berversi, buang cache lama, offline penuh
- `icons/` — ikon 192, 512, 512 maskable, apple-touch-icon 180
- `fonts/` — Plus Jakarta Sans (lokal, biar offline)
- `.nojekyll` — biar GitHub Pages nggak ngolah file pakai Jekyll
- `test.py` — tes otomatis (nggak perlu di-upload)

## Deploy ke GitHub Pages
1. Upload semua isi folder ini (kecuali `test.py`) ke repo, misalnya di folder `warung/` atau root.
2. Settings → Pages → pilih branch-nya. Tunggu sampai link-nya jadi.
3. Di HP (Chrome): buka link-nya → menu ⋮ → **Install aplikasi** / **Tambahkan ke layar utama**.

## Pindahin data lama
Data dari file HTML yang dibuka langsung di HP (`file://`) tersimpan terpisah dari data di link GitHub Pages.
Di file lama: **Cadangkan (.json)**. Di app baru: **Data → Pulihkan dari File**.

## Rilis update
1. Ubah source, lalu jalankan `python3 /workspace/html-upgrade/pwa-src/build.py`. Nama cache di `sw.js` otomatis ganti.
2. Upload ulang. Waktu app dibuka, muncul toast **"Versi baru tersedia, ketuk buat update"**. Ketuk = reload ke versi baru.
