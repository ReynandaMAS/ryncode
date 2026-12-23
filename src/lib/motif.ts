import { Gadis } from './gadis';
import { diam, kursor, pindah } from './gerak';
import { Titik } from './titik';

export type NamaMotif = 'obat' | 'jepang' | 'permata' | 'surat' | 'laut' | 'kode';
/** Terang 0..1, dan warna: 0 tinta, 1 aksen, 2 krem. */
type Hasil = [terang: number, warna: 0 | 1 | 2];
type Pelukis = (x: number, y: number, t: number, W: number, H: number) => Hasil;

const TANGGA = '.:-=+*x#%@';
const jepit = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const putar = (v: number, n: number) => ((v % n) + n) % n;
const TIADA: Hasil = [0, 0];

/** Benda yang mengalir melintasi kartu lalu muncul lagi di sisi seberang. */
interface Benda { x: number; y: number; r: number; laju: number; sudut: number; fase: number; cx?: number; cy?: number; untuk?: number }
const benda = (...d: [number, number, number, number, number][]): Benda[] => d.map(([x, y, r, laju, sudut], i) => ({ x, y, r, laju, sudut, fase: i * 1.9 }));
const letak = (b: Benda, t: number, W: number, H: number, u: number) => {
  if (b.untuk !== t) { // cukup dihitung sekali untuk tiap gambar
    const tepi = b.r * u * 2.4, L = W + tepi * 2;
    b.untuk = t;
    b.cx = putar((b.x + 0.09) * L + t * b.laju * u, L) - tepi;
    b.cy = b.y * H + Math.sin(t * 0.55 + b.fase) * u * 0.022;
  }
  return b as { cx: number; cy: number };
};

/** Tekstur tipis yang mengisi sela di antara benda. */
const dasarObat: Pelukis = (x, y, t) => { // tanda tambah yang menyala bergantian
  const n = Math.floor(x / 88), m = Math.floor(y / 77), a = Math.abs(putar(x + (m % 2) * 44, 88) - 44), b = Math.abs(putar(y, 77) - 38);
  return (a < 5 && b < 17) || (b < 6 && a < 17) ? [0.13 + 0.17 * jepit(Math.sin(t * 0.8 + n * 1.7 + m * 2.3)), 0] : TIADA;
};
const dasarPermata: Pelukis = (x, y, t) => { // kilau kecil
  const n = Math.floor(x / 96), m = Math.floor(y / 88), acak = Math.abs(Math.sin(n * 127.1 + m * 311.7) * 437.5) % 1;
  const a = Math.abs(putar(x, 96) - 24 - acak * 48), b = Math.abs(putar(y, 88) - 24 - acak * 40), r = 26 * jepit(Math.sin(t * 0.9 + acak * 40));
  return (a < 5 && b < r) || (b < 6 && a < r) ? [0.34, acak > 0.7 ? 1 : 0] : TIADA;
};
const dasarSurat: Pelukis = (x, y, t, W) => { // baris tulisan yang sedang diketik
  const m = Math.floor(y / 33), kata = Math.sin(Math.floor(x / 8) * 0.55 + m * 9.7) + Math.sin(Math.floor(x / 8) * 0.23 + m * 4.1);
  return Math.floor(y / 11) % 3 === 1 && kata > -0.75 && x < W * (0.35 + 0.65 * jepit(0.5 + 0.9 * Math.sin(t * 0.22 + m * 1.3))) ? [0.2, 0] : TIADA;
};

const KAPSUL = benda([0.05, 0.16, 0.105, 0.018, -0.5], [0.3, 0.3, 0.12, 0.018, 0.65], [0.57, 0.09, 0.08, 0.018, 0.2], [0.8, 0.95, 0.1, 0.018, -0.4], [0.45, 0.52, 0.075, 0.018, 0.9], [0.92, 0.2, 0.11, 0.018, 1]);
const obat: Pelukis = (x, y, t, W, H) => {
  const u = Math.min(H, W * 1.1);
  for (const b of KAPSUL) {
    const { cx, cy } = letak(b, t, W, H, u), R = b.r * u * 0.62, P = b.r * u * 0.95;
    const dx = x - cx, dy = y - cy;
    if (Math.abs(dx) > R + P || Math.abs(dy) > R + P) continue;
    const a = b.sudut + Math.sin(t * 0.3 + b.fase) * 0.35, c = Math.cos(a), s = Math.sin(a);
    const p = dx * c + dy * s, q = dy * c - dx * s, d = Math.hypot(p - Math.max(-P, Math.min(P, p)), q) / R;
    if (d > 1) continue;
    const kilau = Math.abs(q / R + 0.45) < 0.16 && Math.abs(p) < P ? 0.45 : 0;
    return [jepit(0.4 + 0.5 * Math.sqrt(1 - d * d) - 0.22 * (q / R) + kilau) * (Math.abs(p) < R * 0.07 ? 0.2 : 1), p > 0 ? 1 : 0];
  }
  return dasarObat(x, y, t, W, H);
};

/** Tengah wajah dan ukurannya. Di HP ia mengintip di antara tangkapan layar dan judul. */
const letakGadis = (W: number, H: number) => (W < 700 ? { cx: W * 0.74, cy: H * 0.535, s: W / 430 } : { cx: Math.min(W * 0.2, 340), cy: H * 0.31, s: Math.min(H * 0.0027, W * 0.0019) });
/** Kelopak yang gugur, letaknya dihitung sekali untuk tiap gambar. */
const KELOPAK = Array.from({ length: 12 }, () => ({ x: 0, y: 0, c: 1, s: 0 }));
let kelopakUntuk = NaN;
const jepang: Pelukis = (x, y, t, W, H) => {
  if (kelopakUntuk !== t) {
    kelopakUntuk = t;
    KELOPAK.forEach((k, i) => { k.x = putar(i * 0.137 * W + t * (16 + (i % 4) * 7) + Math.sin(t * 0.8 + i) * 26, W + 60) - 30; k.y = putar(i * 0.31 * H + t * (20 + (i % 5) * 6), H + 60) - 30; k.c = Math.cos(t * 0.9 + i); k.s = Math.sin(t * 0.9 + i); });
  }
  for (const k of KELOPAK) {
    const dx = x - k.x, dy = y - k.y;
    if (dx < 22 && dx > -22 && dy < 22 && dy > -22) { const p = dx * k.c + dy * k.s, q = dy * k.c - dx * k.s; if ((p / 19) ** 2 + (q / 10) ** 2 < 1) return [0.95, 1]; }
  }
  // ombak bersusun
  const r = Math.max(46, Math.min(W, H * 1.6) * 0.075), muka = H * 0.43 + Math.sin(x / W * 5 + t * 0.5) * H * 0.03;
  if (y > muka) {
    const baris = r * 0.5, n0 = Math.floor(y / baris);
    for (let n = n0 + 2; n >= n0; n--) {
      const cx = (n % 2 ? r : 0), dx = putar(x - cx + r + t * 7, 2 * r) - r, dy = y - n * baris, d = Math.hypot(dx, dy) / r;
      if (dy <= 0 && d < 1) return [d > 0.84 ? 0.8 : d < 0.56 && d > 0.38 ? 0.5 : 0.07, 0];
    }
    return [0.06, 0];
  }
  const { cx, cy, s } = letakGadis(W, H), R = s * 118, d = Math.hypot(x - cx, y - cy + s * 6 - Math.sin(t * 0.4) * 5) / R;
  if (d < 1) return [0.52 + 0.12 * (1 - d) - (Math.floor(y / 9) % 6 === 0 ? 0.3 : 0), 1];
  return TIADA;
};

const PERMATA = benda([0.07, 0.2, 0.13, 0.014, 0], [0.25, 0.4, 0.085, 0.014, 1], [0.34, 0.13, 0.1, 0.014, 0], [0.5, 0.52, 0.07, 0.014, 1], [0.62, 0.06, 0.08, 0.014, 1], [0.83, 0.94, 0.11, 0.014, 0], [0.9, 0.12, 0.09, 0.014, 1]);
const permata: Pelukis = (x, y, t, W, H) => {
  const u = Math.min(H, W * 1.1);
  for (const b of PERMATA) {
    const { cx, cy } = letak(b, t, W, H, u), R = b.r * u, dx = (x - cx) / R, dy = (y - cy) / R;
    if (Math.abs(dx) > 1.05 || Math.abs(dy) > 1.05) continue;
    if (b.sudut) { // koin yang berputar pada porosnya
      const c = Math.cos(t * 0.9 + b.fase), e = Math.max(0.12, Math.abs(c)), d = Math.hypot(dx / e, dy);
      if (d < 1) return [d > 0.8 ? 0.95 : Math.abs(dx / e) + Math.abs(dy) < 0.42 ? 0.9 : 0.36 + 0.2 * c, 1];
      continue;
    }
    const lebar = dy < -0.35 ? 0.62 + (dy + 0.85) * 0.76 : 1 - (dy + 0.35) * 0.77;
    if (dy < -0.85 || dy > 0.95 || Math.abs(dx) > lebar) continue;
    const f = dx / lebar, sisi = Math.floor((f + 1) * 2 + Math.sin(t * 0.7 + b.fase) * 0.5), garis = Math.abs(dy + 0.35) < 0.05;
    return [garis ? 1 : jepit([0.3, 0.72, 0.5, 0.88, 0.4][putar(sisi, 5)]! + (dy < -0.35 ? 0.16 : 0)), 0];
  }
  return dasarPermata(x, y, t, W, H);
};

const AMPLOP = benda([0.06, 0.18, 0.15, 0.015, -0.18], [0.31, 0.31, 0.18, 0.015, 0.14], [0.55, 0.52, 0.09, 0.015, -0.2], [0.6, 0.07, 0.11, 0.015, -0.1], [0.82, 0.95, 0.15, 0.015, 0.2], [0.9, 0.25, 0.13, 0.015, -0.25]);
const surat: Pelukis = (x, y, t, W, H) => {
  const u = Math.min(H, W * 1.1);
  for (const b of AMPLOP) {
    const { cx, cy } = letak(b, t, W, H, u), R = b.r * u, a = b.sudut + Math.sin(t * 0.45 + b.fase) * 0.1, X = x - cx, Y = y - cy;
    const dx = (X * Math.cos(a) + Y * Math.sin(a)) / R, dy = (Y * Math.cos(a) - X * Math.sin(a)) / (R * 0.66), g = 9 / R;
    if (Math.abs(dx) > 1 || Math.abs(dy) > 1) continue;
    if (Math.hypot(dx, (dy - 0.12) * 0.66) < 0.17) return [0.95, 1]; // segel
    const lipat = 0.2 - Math.abs(dx) * 1.2;
    if (Math.abs(dx) > 1 - g || Math.abs(dy) > 1 - g * 1.5 || Math.abs(dy - lipat) < g * 1.3) return [0.9, 0];
    return [dy < lipat ? 0.42 : dy > 1.35 - (1 - Math.abs(dx)) * 1.1 ? 0.3 : 0.17, 0];
  }
  return dasarSurat(x, y, t, W, H);
};

const IKAN = benda([0.02, 0.13, 0.1, 0.05, 0], [0.11, 0.36, 0.13, 0.05, 0], [0.24, 0.17, 0.12, 0.05, 1], [0.36, 0.38, 0.09, 0.05, 0], [0.47, 0.14, 0.11, 0.05, 0], [0.59, 0.34, 0.12, 0.05, 1], [0.7, 0.12, 0.1, 0.05, 0], [0.8, 0.37, 0.11, 0.05, 0], [0.9, 0.16, 0.13, 0.05, 1], [0.6, 0.95, 0.08, 0.05, 0]);
const laut: Pelukis = (x, y, t, W, H) => {
  const u = Math.min(H, W * 1.1);
  for (const b of IKAN) {
    const { cx, cy } = letak(b, t, W, H, u), R = b.r * u, dx = (x - cx) / R;
    if (dx < -1.75 || dx > 1.05) continue;
    const dy = (y - cy) / R + Math.sin(t * 5 + b.fase - dx * 1.6) * 0.1 * jepit(0.5 - dx * 0.6);
    const w = b.sudut ? 1 : 0;
    if (Math.hypot(dx - 0.62, dy + 0.1) < 0.1) return [0.04, 0];
    const d = dx * dx + (dy / 0.46) ** 2;
    if (d < 1) return [jepit(0.84 - dy * 0.75 - (dx < 0.35 && Math.sin(dx * 15 + Math.abs(dy) * 9) > 0.35 ? 0.34 : 0)), w];
    if (dx < -0.82 && Math.abs(dy) < (-dx - 0.75) * 0.62) return [0.62, w];
  }
  for (let k = 0; k < 4; k++) {
    const m = H * (0.5 + k * 0.15) + Math.sin(x * 0.009 + t * (0.7 - k * 0.1) + k * 2) * H * 0.026 + Math.sin(x * 0.021 - t * 0.5 + k) * H * 0.012;
    if (Math.abs(y - m) < 9) return [0.6 - k * 0.07, 0];
  }
  return y > H * 0.5 ? [0.05, 0] : TIADA;
};

const kode: Pelukis = (x, y, t, W) => {
  const v = Math.sin(x / W * 9 + t * 0.5) + Math.sin(y * 0.012 - t * 0.35) + Math.sin((x + y) * 0.006 + t * 0.25);
  return [jepit(v * 0.34 - 0.12), v > 2.2 ? 1 : 0];
};
const PELUKIS: Record<NamaMotif, Pelukis> = { obat, jepang, permata, surat, laut, kode };

/** Jatah waktu semua motif di tiap frame (ms). Sisanya dilanjutkan di frame berikutnya, jadi scroll tidak pernah menunggu. */
const JATAH = 2.5;
let frame = -1, terpakai = 0;

/** Latar kartu proyek: satu gambar bergerak yang tersusun dari simbol kode. */
export class Motif {
  private g: Titik; private lukis: Pelukis;
  private W = 0; private H = 0; private teks = { x: 0, y: 0 }; private layar = { a: 0, b: 0, c: 0, d: 0 }; private warna: string[]; private dpr = 1; private lalu = -1; private kerja?: Generator<void>; private px = 8; private py = 11; private gadis?: Gadis; private hangat = 0;

  constructor(private el: HTMLCanvasElement, nama: string | undefined, tinta: string, aksen: string) {
    this.g = new Titik(el);
    this.lukis = PELUKIS[nama as NamaMotif] ?? kode;
    if (nama === 'jepang') this.gadis = new Gadis();
    this.warna = [tinta, aksen, '#fff4e4'];
    this.pas();
  }

  /** Lembar simbol seukuran layar, supaya tidak perlu diperkecil lagi di tiap gambar. */
  private cetak(sisi: number) {
    const e = document.createElement('canvas'), c = e.getContext('2d')!;
    e.width = sisi * TANGGA.length; e.height = sisi * 3;
    c.font = `700 ${sisi * 0.8}px "Geist Mono", monospace`; c.textAlign = 'center'; c.textBaseline = 'middle';
    this.warna.forEach((w, b) => { c.fillStyle = w; [...TANGGA].forEach((h, i) => c.fillText(h, sisi * (i + 0.5), sisi * (b + 0.5))); });
    return e;
  }

  pas() {
    const { el } = this, dpr = Math.min(devicePixelRatio || 1, 1.5);
    this.W = el.clientWidth; this.H = el.clientHeight;
    el.width = Math.round(this.W * dpr); el.height = Math.round(this.H * dpr);
    const kecil = this.W < 700;
    this.dpr = dpr;
    [this.px, this.py] = this.gadis && !kecil ? [7.2, 9.9] : [8, 11];
    this.g.lembar(0, this.cetak(Math.round(this.px * 1.9 * dpr)), TANGGA.length, 3);
    if (this.gadis) this.g.lembar(1, this.cetak(Math.round((kecil ? 6 : 8.8) * dpr)), TANGGA.length, 3);
    const isi = el.parentElement!.querySelector<HTMLElement>(':scope > div')!;
    this.teks = { x: isi.offsetLeft + isi.offsetWidth, y: isi.offsetTop };
    const s = el.parentElement!.querySelector<HTMLElement>('.shot')!, tengah = matchMedia('(max-width:860px)').matches ? 0 : s.offsetHeight / 2;
    // petak yang selalu tertutup tangkapan layar tidak perlu digambar; tepinya disisakan karena gambarnya miring saat masuk
    this.layar = { a: s.offsetLeft + 60, b: s.offsetTop - tengah + 60, c: s.offsetLeft + s.offsetWidth - 60, d: s.offsetTop - tengah + s.offsetHeight - 60 };
    this.lalu = -1; this.kerja = undefined;
    if (diam) for (const _ of this.langkah(3, this.el.getBoundingClientRect()));
  }

  gambar(t: number) {
    if (this.lalu >= 0 && pindah.jalan) return;
    if (!this.kerja && this.lalu >= 0 && t - this.lalu < 0.03) return; // cukup 30 gambar per detik
    if (frame !== t) { frame = t; terpakai = 0; }
    if (terpakai >= JATAH && this.lalu >= 0) return;
    const r = this.el.getBoundingClientRect();
    if (!this.W || r.bottom < 0 || r.top > innerHeight) return;
    const atas = this.el.parentElement!.nextElementSibling;
    if (atas && atas.getBoundingClientRect().top < r.top + r.height * 0.4) return; // sudah tertumpuk kartu berikutnya
    const mulai = performance.now(), pertama = this.lalu < 0;
    if (!this.kerja) { this.kerja = this.langkah(t, r); this.lalu = t; }
    do { if (this.kerja.next().done) { this.kerja = undefined; break; } } while (pertama || performance.now() - mulai < JATAH - terpakai);
    terpakai += performance.now() - mulai;
  }

  /** Satu gambar utuh, dikerjakan baris demi baris. Yang tampil baru berganti setelah semuanya selesai. */
  private *langkah(t: number, r: DOMRect): Generator<void> {
    const { g, W, H, teks, layar } = this;
    const k = r.width / W, mx = (kursor.x - r.left) / k, my = (kursor.y - r.top) / k;
    this.hangat += ((kursor.aktif ? 1 : 0) - this.hangat) * 0.12;
    g.mulai();
    const PETAK_X = this.px, PETAK_Y = this.py, { gadis, dpr } = this, simbol = (v: number) => Math.min(TANGGA.length - 1, Math.floor(v * TANGGA.length));
    let tutupi = (_x: number, _y: number) => false;
    if (gadis) {
      // karakternya memakai petak yang lebih rapat daripada latarnya
      const l = letakGadis(W, H), hx = W < 700 ? 3 : 4.4, hy = hx * 1.32, x0 = l.cx - 112 * l.s, y0 = l.cy - 130 * l.s, n = Math.ceil(224 * l.s / hx), m = Math.ceil(322 * l.s / hy);
      gadis.siap(t, n, m, hx, hy, l.cx - x0, l.cy - y0, l.s, mx - x0, my - y0, kursor.aktif && mx > -W && mx < W * 2);
      tutupi = (x, y) => !!gadis.baca(Math.floor((x - x0) / hx), Math.floor((y - y0) / hy));
      yield;
      for (let b = 0; b < m; b++) { if (b % 4 === 3) yield; for (let a = 0; a < n; a++) {
        const o = gadis.baca(a, b), x = x0 + (a + 0.5) * hx, y = y0 + (b + 0.5) * hy;
        if (!o || y > H + 5 || (x > layar.a && x < layar.c && y > layar.b && y < layar.d)) continue;
        g.taruh(1, x * dpr, y * dpr, simbol(o[0]), o[1], (0.32 + 0.68 * o[0]) * (1 - 0.86 * jepit((y - teks.y + 70) / 90) * jepit((teks.x + 90 - x) / 110)));
      } }
    }
    for (let y = PETAK_Y / 2; y < H; y += PETAK_Y) { yield; for (let x = PETAK_X / 2; x < W; x += PETAK_X) {
      if (x > layar.a && x < layar.c && y > layar.b && y < layar.d) { x += Math.floor((layar.c - x) / PETAK_X) * PETAK_X; continue; }
      let px = x, py = y, dekat = 0;
      if (this.hangat > 0.02) { // kursor seperti lensa: gambar di bawahnya terdorong ke luar
        const dx = x - mx, dy = y - my, d2 = dx * dx + dy * dy;
        if (d2 < 28900) { dekat = (1 - Math.sqrt(d2) / 170) * this.hangat; px -= dx * dekat * 0.7; py -= dy * dekat * 0.7; }
      }
      if (gadis && tutupi(x, y)) continue;
      const [v, w] = this.lukis(px, py, t, W, H), terang = Math.max(v, dekat * 0.35);
      if (terang < 0.04) continue;
      // di belakang tulisan, gambarnya diredupkan
      const tutup = jepit((y - teks.y + 70) / 90) * jepit((teks.x + 90 - x) / 110);
      g.taruh(0, x * dpr, y * dpr, simbol(terang), w, (0.1 + 0.5 * terang + dekat * 0.25) * (1 - 0.8 * tutup));
    }
    }
    g.tampilkan();
  }

  buang() { this.g.buang(); }
}
