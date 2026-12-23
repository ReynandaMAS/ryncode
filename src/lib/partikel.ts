import { diam, kursor, pindah } from './gerak';

const SIMBOL = [...'{}<>;=/()[]01#*+&$'], WARNA = ['#a9c0da', '#7f9ab6', '#d9977a'];
const acak = (a: number, b: number) => a + Math.random() * (b - a);
const UKURAN = 48; // sisi gambar tiap huruf di lembar cetak

interface Titik { x: number; y: number; z: number; vx: number; vy: number; huruf: string; warna: number; fase: number; terang: number; tuju?: { x: number; y: number; huruf: string; warna: number; mulai: number } }

/** Simbol kode yang melayang di latar, dan sesekali berkumpul menjadi satu baris kode. */
export class Partikel {
  private g: CanvasRenderingContext2D;
  private titik: Titik[] = [];
  private cetakan = new Map<string, HTMLCanvasElement>();
  private W = 0; private H = 0; private gulir = scrollY; private lalu = 0;
  private jadwal = 2.5; private bubar = 0; private urut = Math.floor(Math.random() * 50);

  constructor(private el: HTMLCanvasElement, private kata: string[]) {
    this.g = el.getContext('2d')!;
    this.pas();
  }

  pas() {
    const W = innerWidth, H = innerHeight, dpr = Math.min(devicePixelRatio || 1, 1.5);
    // bilah alamat di HP mengubah tinggi layar, jadi jumlah titik hanya disusun ulang saat lebarnya berubah
    const lebarBaru = W !== this.W;
    this.W = W; this.H = H;
    this.el.width = Math.round(W * dpr); this.el.height = Math.round(H * dpr);
    this.g.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (lebarBaru) {
      this.bubar = 0;
      const n = Math.round(Math.min(200, Math.max(46, (W * H) / 7000)));
      this.titik = Array.from({ length: n }, () => ({
        x: acak(0, W), y: acak(0, H), z: Math.random() ** 1.6, vx: 0, vy: 0, fase: acak(0, 6.28), terang: 0,
        huruf: SIMBOL[Math.floor(Math.random() * SIMBOL.length)]!, warna: Math.random() < 0.14 ? 2 : Math.random() < 0.5 ? 0 : 1,
      }));
    }
    if (diam) this.gambar(0);
  }

  private cetak(huruf: string, warna: number) {
    const kunci = huruf + warna;
    let c = this.cetakan.get(kunci);
    if (!c) {
      c = document.createElement('canvas'); c.width = c.height = UKURAN;
      const g = c.getContext('2d')!;
      g.font = `600 ${UKURAN * 0.72}px "Geist Mono", monospace`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = WARNA[warna]!; g.fillText(huruf, UKURAN / 2, UKURAN / 2);
      this.cetakan.set(kunci, c);
    }
    return c;
  }

  /** Mencari tempat yang tidak ada tulisan, gambar, atau tombolnya. */
  private tempat(lebar: number) {
    for (let k = 0; k < 14; k++) {
      const x = acak(24, this.W - lebar - 24), y = acak(90, this.H - 40);
      let kosong = x > 0;
      for (let i = 0; kosong && i <= 6; i++) for (const dy of [-16, 16]) {
        const e = document.elementFromPoint(x + (lebar * i) / 6, y + dy);
        if (e && !(/^(HTML|BODY|MAIN|SECTION|DIV|HEADER|ARTICLE|FOOTER)$/.test(e.tagName) && ![...e.childNodes].some(n => n.nodeType === 3 && n.textContent!.trim()) && !e.closest('.sk,.card,.hero,.tl,.kin'))) kosong = false;
      }
      if (kosong) return { x, y };
    }
    return null;
  }

  private susun(waktu: number) {
    this.jadwal = waktu + 1.5;
    const teks = this.kata[this.urut++ % this.kata.length];
    if (!teks) return;
    const langkah = 10.4, di = this.tempat(teks.length * langkah);
    if (!di) return;
    const bebas = new Set(this.titik);
    let kutip = false;
    [...teks].forEach((huruf, i) => {
      const tanda = /["'`]/.test(huruf), warna = kutip || tanda ? 2 : 0;
      if (tanda) kutip = !kutip;
      if (huruf === ' ') return;
      const x = di.x + (i + 0.5) * langkah;
      let dekat: Titik | undefined, d = Infinity;
      for (const t of bebas) { const j = (t.x - x) ** 2 + (t.y - di.y) ** 2; if (j < d) { d = j; dekat = t; } }
      if (!dekat) return;
      bebas.delete(dekat);
      dekat.tuju = { x, y: di.y, huruf, warna, mulai: waktu + i * 0.035 };
    });
    this.bubar = waktu + 6.5;
  }

  private lepas(waktu: number) {
    for (const t of this.titik) if (t.tuju) { t.huruf = t.tuju.huruf; t.warna = t.tuju.warna; t.tuju = undefined; t.vx = acak(-70, 70); t.vy = acak(-70, 70); }
    this.bubar = 0; this.jadwal = waktu + acak(2.5, 5);
  }

  /** Klik mendorong simbol di sekitarnya. */
  dorong(x: number, y: number) {
    for (const t of this.titik) { const dx = t.x - x, dy = t.y - y, d = Math.hypot(dx, dy) || 1; if (d < 260) { const f = (1 - d / 260) * 620; t.vx += (dx / d) * f; t.vy += (dy / d) * f; } }
  }

  gambar(waktu: number) {
    if (pindah.tertutup && waktu - this.lalu < 0.03) return; // hampir semua tertutup kartu, cukup setengahnya
    if (pindah.jalan) { this.lalu = waktu; return; }
    const { g, W, H } = this, dt = Math.min(0.05, waktu - this.lalu || 0.016);
    this.lalu = waktu;
    const geser = scrollY - this.gulir; this.gulir = scrollY;
    if (!diam) {
      if (this.bubar && (waktu > this.bubar || Math.abs(geser) > 3)) this.lepas(waktu);
      else if (!this.bubar && waktu > this.jadwal && Math.abs(geser) < 1) this.susun(waktu);
    }
    const redam = Math.exp(-2.4 * dt);
    g.clearRect(0, 0, W, H);
    for (const t of this.titik) {
      const kumpul = t.tuju && waktu > t.tuju.mulai ? t.tuju : undefined;
      let dekat = 0;
      if (kursor.aktif) {
        const dx = t.x - kursor.x, dy = t.y - kursor.y, d = Math.hypot(dx, dy) || 1;
        if (d < 190) { dekat = 1 - d / 190; const f = dekat * dekat * 900 * dt; t.vx += (dx / d - (dy / d) * 0.7) * f; t.vy += (dy / d + (dx / d) * 0.7) * f; }
      }
      let huruf = t.huruf, warna = t.warna, tiba = 0;
      if (kumpul) {
        const dx = kumpul.x - t.x, dy = kumpul.y - t.y, d = Math.hypot(dx, dy);
        t.vx += dx * 34 * dt - t.vx * 7 * dt; t.vy += dy * 34 * dt - t.vy * 7 * dt;
        tiba = Math.max(0, 1 - d / 160); warna = kumpul.warna;
        huruf = d < 14 ? kumpul.huruf : SIMBOL[Math.floor(waktu * 16 + t.fase * 9) % SIMBOL.length]!;
      } else {
        t.vx *= redam; t.vy *= redam;
        t.x += Math.sin(waktu * 0.4 + t.fase) * 7 * dt; t.y -= (5 + 13 * t.z) * dt + geser * (0.12 + 0.4 * t.z);
        if (t.y < -30) { t.y = H + 28; t.x = acak(0, W); } else if (t.y > H + 30) { t.y = -28; t.x = acak(0, W); }
        if (t.x < -30) t.x = W + 28; else if (t.x > W + 30) t.x = -28;
      }
      t.x += t.vx * dt; t.y += t.vy * dt;
      t.terang += (Math.max(dekat, tiba * 0.68) - t.terang) * Math.min(1, dt * 7);
      const kedip = 0.8 + 0.2 * Math.sin(waktu * 1.3 + t.fase * 3);
      g.globalAlpha = Math.min(0.95, (0.15 + 0.36 * t.z) * kedip + t.terang * 0.75);
      const s = (15 + 15 * t.z) * (1 - tiba) + 24.5 * tiba;
      g.drawImage(this.cetak(huruf, warna), t.x - s / 2, t.y - s / 2, s, s);
    }
    g.globalAlpha = 1;
  }
}
