const WARNA = ['#e2a184', '#8ba6bf'];
interface Huruf { x: number; y: number; i: number; w: number; muncul: number; baris: number; vx: number; vy: number; putar: number }

/**
 * Pesan error saat berpindah halaman: muncul mengikuti tirai, lalu pecah berjatuhan.
 * Semua posisi dihitung dari waktu, jadi tidak ada yang tertinggal kalau satu gambar terlewat.
 */
export class Galat {
  private g: CanvasRenderingContext2D; private lembar?: HTMLCanvasElement; private urutan = new Map<string, number>();
  private huruf: Huruf[] = []; private W = 0; private H = 0; private dpr = 1; private sisi = 0; private ukuran = 16;

  constructor(private el: HTMLCanvasElement, private pesan: string[]) { this.g = el.getContext('2d')!; }

  /** Menyusun baris untuk satu perpindahan. */
  siapkan() {
    const W = innerWidth, H = innerHeight, dpr = Math.min(devicePixelRatio || 1, 1.5), kecil = W < 700;
    if (!this.lembar || dpr !== this.dpr || kecil !== (this.W < 700)) { this.dpr = dpr; this.ukuran = kecil ? 13 : 16; this.cetak(); }
    if (W !== this.W || H !== this.H) { this.W = W; this.H = H; this.el.width = Math.round(W * dpr); this.el.height = Math.round(H * dpr); }
    const langkah = this.ukuran * 0.61, tinggi = this.ukuran * 2.7, tengah = Math.min(W * 0.075, H * 0.16) + 14;
    const acak = [...this.pesan].sort(() => Math.random() - 0.5);
    let n = 0, baris = 0;
    this.huruf = [];
    const letak = Array.from({ length: Math.floor(H / tinggi) }, (_, i) => (i + 0.6) * tinggi).sort(() => Math.random() - 0.5);
    for (const y of letak) {
      if (!acak.length) return;
      if (Math.abs(y - H / 2) < tengah) continue; // ruang untuk nama halaman
      for (let x = W * (Math.random() * 0.16 + 0.02); x < W * (kecil ? 0.3 : 0.8); baris++) {
        const teks = acak[n++ % acak.length]!, w = Math.random() < 0.62 ? 0 : 1, awal = 0.04 + (1 - y / H) * 0.6 + Math.random() * 0.1;
        if (this.huruf.length + teks.length > (kecil ? 340 : 760)) return;
        [...teks].forEach((c, k) => {
          const i = this.urutan.get(c);
          if (i === undefined) return;
          const px = x + k * langkah, sudut = Math.atan2(y - H / 2, px - W / 2) + (Math.random() - 0.5) * 1.1, dorong = 90 + Math.random() * 420;
          this.huruf.push({ x: px, y, i, w, muncul: awal + k * 0.007, baris, vx: Math.cos(sudut) * dorong, vy: Math.sin(sudut) * dorong * 0.7 - 130, putar: (Math.random() - 0.5) * 9 });
        });
        x += teks.length * langkah + W * (0.05 + Math.random() * 0.16);
      }
    }
  }

  private cetak() {
    const daftar = [...new Set(this.pesan.join(''))].filter(c => c !== ' ');
    this.urutan = new Map(daftar.map((c, i) => [c, i]));
    const s = this.sisi = Math.ceil(this.ukuran * 1.5 * this.dpr), e = this.lembar = document.createElement('canvas'), c = e.getContext('2d')!;
    e.width = s * Math.max(1, daftar.length); e.height = s * 2;
    c.font = `600 ${this.ukuran * this.dpr}px "Geist Mono", monospace`; c.textAlign = 'center'; c.textBaseline = 'middle';
    WARNA.forEach((w, b) => { c.fillStyle = w; daftar.forEach((h, i) => c.fillText(h, s * (i + 0.5), s * (b + 0.5))); });
  }

  /** t = detik sejak perpindahan mulai, pecah = detik saat huruf mulai berjatuhan. */
  gambar(t: number, pecah: number) {
    const { g, W, H, sisi: s, dpr } = this, q = Math.max(0, t - pecah), detak = Math.floor(t * 14);
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W * dpr, H * dpr);
    const pudar = q ? Math.max(0, 1 - q / 0.85) : 1;
    if (!pudar || !this.lembar) return;
    const rem = (1 - Math.exp(-2.2 * q)) / 2.2;
    for (const h of this.huruf) {
      if (t < h.muncul) continue;
      let x = h.x, y = h.y;
      if (q) { x += h.vx * rem; y += h.vy * rem + 760 * q * q; if (y > H + 20) continue; }
      else { // sesekali satu baris bergeser seperti gambar rusak
        const r = Math.abs(Math.sin(detak * 12.99 + h.baris * 78.23) * 43758.5) % 1;
        if (r > 0.86) x += (r - 0.93) * 320;
      }
      g.globalAlpha = Math.min(1, (t - h.muncul) * 12) * (h.w ? 0.62 : 0.95) * pudar;
      if (q) { const a = h.putar * q, c = Math.cos(a), d = Math.sin(a); g.setTransform(c, d, -d, c, x * dpr, y * dpr); g.drawImage(this.lembar, h.i * s, h.w * s, s, s, -s / 2, -s / 2, s, s); }
      else g.drawImage(this.lembar, h.i * s, h.w * s, s, s, Math.round(x * dpr - s / 2), Math.round(y * dpr - s / 2), s, s);
    }
    g.globalAlpha = 1;
  }
}

const RUSAK = '!#%&?/0x{}<>*=';
/** Mengisi nama halaman huruf demi huruf, supaya bisa dibuka dari tanda acak. */
export function pasangNama(el: HTMLElement, nama: string) {
  el.textContent = '';
  const isi = document.createElement('span'), huruf: HTMLElement[] = [];
  nama.split(' ').forEach((kata, i) => {
    if (i) isi.append(' ');
    const k = document.createElement('span'); k.className = 'kata';
    for (const c of kata) { const h = document.createElement('i'); h.textContent = c; k.append(h); huruf.push(h); }
    isi.append(k);
  });
  el.append(isi);
  let lalu = -1;
  return (p: number) => {
    const detak = Math.floor(p * 13), jadi = p * (huruf.length + 3) - 2;
    if (detak === lalu && p < 1) return;
    lalu = detak;
    huruf.forEach((h, i) => { const acak = i > jadi && p < 1; h.classList.toggle('acak', acak); if (acak) h.dataset.c = RUSAK[(detak * 5 + i * 7) % RUSAK.length]; });
  };
}
