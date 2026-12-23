/** Bentuk config.json. */
export interface Config { situs: Situs; menu: Menu[] }
export interface Situs { nama: string; logo: string; deskripsi: string; footer: string; partikel?: boolean; partikel_kode?: string[]; pesan_error?: string[] }

interface Dasar<J extends string, I> { slug: string; label: string; deskripsi?: string; jenis: J; tampil?: boolean; di_menu?: boolean; isi: I }
export type Menu =
  | Dasar<'profil', IsiProfil>
  | Dasar<'skill', IsiSkill>
  | Dasar<'proyek', IsiProyek>
  | Dasar<'sertifikat', IsiSertifikat>
  | Dasar<'blog', IsiBlog>
  | Dasar<'kontak', IsiKontak>
  | Dasar<'jasa', IsiJasa>
  | Dasar<'halaman', IsiHalaman>;

export interface Riwayat { nama: string; peran: string; mulai: string; selesai?: string; jenis?: 'kerja' | 'pelatihan' | 'pendidikan' }
export interface IsiProfil {
  foto: string; kalimat: string; keahlian: string[]; pernyataan: string;
  tentang: string | string[]; judul_riwayat: string; riwayat?: Riwayat[];
}
export interface Skill { nama: string; dipakai?: string; ikon?: string }
export interface IsiSkill { catatan?: string; kategori: { nama: string; daftar: (Skill | string)[] }[] }
export interface Proyek {
  nama: string; deskripsi: string; teknologi: string; gambar: string;
  situs?: string; github?: string; warna?: string; warna_teks?: string; motif?: string; warna_motif?: string;
}
export interface IsiProyek { kelompok: { nama: string; kosong?: string; daftar: Proyek[] }[] }
export interface Sertifikat { nama: string; penerbit: string; tanggal: string; gambar: string; asli?: string }
export interface IsiSertifikat { daftar: Sertifikat[] }
export interface Tulisan { slug: string; label?: string; kategori: string; judul: string; ringkasan: string; gambar?: string; isi: Blok[] }
export interface IsiBlog { daftar: Tulisan[] }
export interface IsiKontak { pembuka: string; kata_besar: string; email: string; kalimat: string; tautan: { nama: string; url: string }[] }
export type BlokSketsa = 'hero' | 'poin' | 'produk' | 'galeri' | 'teks' | 'kasir' | 'tabel' | 'grafik' | 'bayar' | 'blog' | 'form' | 'peta' | 'masuk' | 'chat';
export interface JenisJasa { nama: string; contoh?: string; sketsa: BlokSketsa[] }
export interface Paket { nama: string; harga: string; isi: string[] }
export interface IsiJasa {
  pembuka: string; kata_besar: string; kalimat: string; whatsapp?: string; email?: string;
  judul_susun: string; jenis: JenisJasa[]; fitur: { nama: string; sketsa: BlokSketsa }[];
  judul_contoh: string; judul_alur: string; alur: { judul: string; teks: string }[];
  judul_paket?: string; paket?: Paket[]; judul_tanya?: string; tanya?: { tanya: string; jawab: string }[];
}
export interface IsiHalaman { judul?: string; ringkasan?: string; gambar?: string; blok: Blok[] }

export type Blok =
  | string
  | { teks: string | string[] }
  | { judul: string }
  | { kode: string | string[] }
  | { langkah: string[] }
  | { poin: string[] }
  | { gambar: string; keterangan?: string }
  | { tombol: string; url: string }
  | { pertanyaan: string; jawaban?: string | string[] };
