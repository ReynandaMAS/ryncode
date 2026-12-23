# ryncode portofolio

React 19, TypeScript (strict), Vite, React Router, GSAP, dan Lenis.

## Menjalankan

Perlu Node.js 22 atau lebih baru.

```bash
npm install
npm run dev        # mode pengembangan
npm run build      # cek tipe, lalu hasilnya di folder dist
```

Unggah **isi** folder `dist` ke folder utama domain. Folder `src` dan `node_modules` tidak perlu diunggah.

## Deploy ke Vercel

1. Unggah folder ini ke repository GitHub.
2. Di vercel.com pilih Add New > Project, lalu impor repository itu. Pengaturannya terbaca dari `vercel.json`, jadi langsung Deploy.

Di Vercel tidak ada File Manager. Untuk mengubah isi situs, ubah `public/config.json` di GitHub. Vercel men-deploy ulang sendiri setelah perubahan disimpan. File `tambahkan-ke-htaccess.txt` tidak dipakai di Vercel.

## Isi situs

Semua menu dan isinya ada di `public/config.json`. File ini dibaca saat situs dibuka, jadi `config.json` di hosting bisa diubah tanpa build ulang. Kalau diubah di hosting, salin juga ke `public/` supaya tidak tertimpa build berikutnya. Contohnya ada di `PANDUAN.md`.

## Struktur

```
public/               config.json, icons.json, gambar
skrip/buat-halaman    membuat satu HTML per menu dan tulisan setelah build
src/tipe.ts           bentuk config.json
src/App.tsx           memilih halaman dan menjalankan transisinya
src/halaman/          satu komponen per "jenis" menu
src/komponen/         navigasi, teks, blok, kata kinetik
src/lib/              scroll dan animasi, potret WebGL, garis waktu
```

## Menambah jenis halaman baru

1. Tambahkan bentuk isinya di `Menu` dalam `src/tipe.ts`.
2. Buat komponennya di `src/halaman/`.
3. Daftarkan di `switch` dalam `src/App.tsx`.
