# Panduan mengisi situs ryncode

Semua menu dan isinya ada di `config.json`. Ubah file itu lewat File Manager hosting, simpan, lalu muat ulang situsnya. File lain tidak perlu disentuh.

## Pemasangan pertama

1. Cadangkan situs lama.
2. Unggah dan ekstrak semua isi zip ke folder utama domain (`public_html`).
3. Tempel isi `tambahkan-ke-htaccess.txt` ke file `.htaccess`. Tanpa langkah ini halaman yang ada sekarang tetap jalan, tetapi alamat menu dan tulisan baru akan 404 kalau dibuka langsung.

## Menambah menu

Tambahkan satu blok di dalam `"menu"`. Urutannya sama dengan urutan di situs.

```json
{
  "slug": "layanan",
  "label": "Layanan",
  "jenis": "halaman",
  "tampil": true,
  "isi": {
    "judul": "Layanan",
    "ringkasan": "Satu kalimat pembuka.",
    "gambar": "",
    "blok": [
      { "judul": "Pembuatan website" },
      { "teks": "Penjelasannya di sini." }
    ]
  }
}
```

- `slug`: alamatnya, menjadi `ryncode.my.id/layanan`. Huruf kecil, angka, dan tanda hubung saja.
- `label`: tulisan di menu.
- `tampil`: `false` untuk menyembunyikan menu tanpa menghapus isinya.
- `di_menu`: `false` supaya halamannya ada tetapi tidak muncul di menu. Halaman Joki Web memakai ini dan dibuka dari tombol di Contact. Ubah menjadi `true` untuk memunculkannya di menu.
- `jenis`: bentuk halamannya, lihat tabel berikut.

Menu contoh "Layanan" sudah tersedia. Ubah `"tampil"` menjadi `true` untuk mencobanya. Menu paling atas selalu menjadi halaman depan.

| jenis | untuk | isi utamanya |
|---|---|---|
| `profil` | About | `foto`, `kalimat`, `keahlian`, `pernyataan`, `tentang`, `riwayat` |
| `skill` | Skill | `kategori`, masing-masing punya `daftar` |
| `proyek` | Portofolio | `kelompok` (tab), masing-masing punya `daftar` |
| `sertifikat` | Certification | `daftar` |
| `blog` | Blogs | `daftar` tulisan |
| `jasa` | Joki Web | `whatsapp`, `jenis`, `fitur`, `alur`, `paket`, `tanya` |
| `kontak` | Contact | `email`, `kalimat`, `tautan` |
| `halaman` | menu baru apa saja | `judul`, `ringkasan`, `gambar`, `blok` |

## Menambah isi

**Proyek**

```json
{
  "nama": "Nama proyek",
  "deskripsi": "Satu kalimat.",
  "teknologi": "Laravel, MySQL",
  "situs": "https://alamat.ryncode.my.id/",
  "github": "https://github.com/ReynandaMAS",
  "gambar": "img/web-proyek.webp",
  "warna": "#40607f",
  "motif": "kode",
  "warna_motif": "#d9977a",
  "warna_teks": "#fff"
}
```

`motif` adalah gambar bergerak di latar kartu: `obat`, `jepang`, `permata`, `surat`, `laut`, atau `kode`. `warna_motif` adalah warna aksennya.

Gambarnya diunggah ke folder `img`, ukuran 1200 x 750. Proyek API masuk ke `daftar` di kelompok `API`.

**Skill:** `{ "nama": "Docker", "dipakai": "Apotek POS" }`. Bagian `dipakai` boleh dihilangkan. Logo muncul otomatis kalau namanya ada di `icons.json`. Kalau tidak ada, tampil huruf pertamanya.

**Riwayat kerja:** `mulai` dan `selesai` ditulis `"2024-08"`. Tulis `"sekarang"` kalau masih berjalan. `jenis`: `kerja`, `pelatihan`, atau `pendidikan`.

**Tulisan blog**

```json
{
  "slug": "judul-singkat",
  "label": "Judul singkat",
  "kategori": "Catatan masalah",
  "judul": "Judul lengkap tulisan",
  "ringkasan": "Satu atau dua kalimat.",
  "gambar": "img/blog-judul.webp",
  "isi": [
    { "teks": "Paragraf pertama." }
  ]
}
```

## Partikel kode di latar

Di bagian `"situs"` paling atas: `partikel` diisi `false` untuk mematikannya, dan `partikel_kode` berisi baris kode yang sesekali terbentuk. Paling enak dilihat kalau tiap baris di bawah 28 huruf. Pakai `\"` untuk tanda kutip di dalamnya.

`pesan_error` berisi pesan yang muncul sekilas saat berpindah halaman. Isi `[]` untuk mematikannya, tirainya tetap jalan.

## Halaman Joki Web

- `whatsapp`: isi nomornya, misalnya `"081234567890"`. Tombol WhatsApp muncul setelah nomor diisi. Selama kosong, kiriman lewat email dari halaman Contact.
- `jenis`: pilihan jenis website. `contoh` harus sama dengan `nama` proyek di Portofolio.
- `fitur`: pilihan fitur.
- `sketsa`: gambar yang muncul di sketsa. Pilihannya `hero`, `poin`, `produk`, `galeri`, `teks`, `kasir`, `tabel`, `grafik`, `bayar`, `blog`, `form`, `peta`, `masuk`, `chat`.
- `paket` dan `tanya` tidak tampil selama kosong. Contoh isinya:

```json
"paket": [
  { "nama": "Nama paket", "harga": "Rp ...", "isi": ["Yang didapat", "Yang didapat"] }
],
"tanya": [
  { "tanya": "Pertanyaannya?", "jawab": "Jawabannya." }
]
```

## Blok untuk tulisan dan halaman

| blok | contoh |
|---|---|
| paragraf | `{ "teks": "Isi paragraf." }` |
| judul bagian | `{ "judul": "Kenapa bisa terjadi" }` |
| daftar | `{ "poin": ["Satu", "Dua"] }` |
| langkah bernomor | `{ "langkah": ["Pertama", "Kedua"] }` |
| kode | `{ "kode": ["baris 1", "baris 2"] }` |
| gambar | `{ "gambar": "img/foto.webp", "keterangan": "Teks kecil" }` |
| tombol | `{ "tombol": "Hubungi saya", "url": "contact" }` |

Di dalam teks bisa dipakai `*miring*`, `**tebal**`, `` `kode` ``, dan `[tautan](https://contoh.com)`.

## Pertanyaan yang belum dijawab

Di dua tulisan blog ada blok seperti ini:

```json
{ "pertanyaan": "Bagian mana yang paling sulit?", "jawaban": "" }
```

Pertanyaannya tidak pernah tampil di situs. Isi `jawaban`, dan jawabannya muncul sebagai paragraf.

## Kalau situs menampilkan "Ada salah tulis di config.json"

Biasanya ada koma yang kurang di antara dua blok, koma berlebih setelah blok terakhir, atau tanda kutip yang belum ditutup. Untuk memakai tanda kutip di dalam teks, tulis `\"`. Isi file bisa diperiksa di https://jsonlint.com sebelum disimpan. Simpan salinan `config.json` sebelum mengubahnya.
