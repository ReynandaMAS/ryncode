/**
 * Gadis festival, digambar dengan garis dan bidang lalu dibaca ulang sebagai simbol.
 * Satu piksel kanvas = satu petak. Merah = kerapatan, hijau = aksen, biru = warna terang.
 */
const TINTA = 'rgb(225,0,0)', PEKAT = 'rgb(255,0,0)', RAMBUT = 'rgb(176,0,0)', KILAP = 'rgb(84,0,0)';
const KULIT = 'rgb(205,0,255)', TEDUH = 'rgb(120,0,255)', PUTIH = 'rgb(255,0,255)', MERAH = 'rgb(215,255,0)', MERAHTUA = 'rgb(255,255,0)', PIPI = 'rgb(120,255,0)';

export class Gadis {
  private c = document.createElement('canvas');
  private g = this.c.getContext('2d', { willReadFrequently: true })!;
  private data: Uint8ClampedArray = new Uint8ClampedArray(0);
  private lihat = { x: 0, y: 0 };

  /** (cx, cy) tengah wajah, s = piksel layar per satuan gambar. */
  siap(t: number, kolom: number, baris: number, px: number, py: number, cx: number, cy: number, s: number, mx: number, my: number, aktif: boolean) {
    const { c, g } = this;
    if (c.width !== kolom || c.height !== baris) { c.width = kolom; c.height = baris; }
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, kolom, baris);
    const napas = Math.sin(t * 1.1) * 1.3;
    g.setTransform(s / px, 0, 0, s / py, cx / px, (cy + napas * s) / py);
    const jx = aktif ? mx - cx : Math.sin(t * 0.35) * 160, jy = aktif ? my - cy : Math.sin(t * 0.5) * 40, j = Math.hypot(jx, jy) || 1, k = Math.min(1, j / 160);
    this.lihat.x += ((jx / j) * k - this.lihat.x) * 0.12; this.lihat.y += ((jy / j) * k - this.lihat.y) * 0.12;
    this.lukis(t);
    this.data = g.getImageData(0, 0, kolom, baris).data;
  }

  /** null kalau petaknya di luar gambar. */
  baca(kol: number, bar: number): [number, 0 | 1 | 2] | null {
    const i = (bar * this.c.width + kol) * 4, d = this.data;
    if (kol < 0 || kol >= this.c.width || !(d[i + 3]! > 105)) return null;
    return [d[i]! / 255, d[i + 2]! > 128 ? 2 : d[i + 1]! > 128 ? 1 : 0];
  }

  private isi(w: string, d: string) { this.g.fillStyle = w; this.g.fill(new Path2D(d)); }
  private garis(w: string, tebal: number, d: string) { this.g.strokeStyle = w; this.g.lineWidth = tebal; this.g.stroke(new Path2D(d)); }
  private bulat(w: string, x: number, y: number, rx: number, ry: number, a = 0) { const { g } = this; g.fillStyle = w; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 6.284); g.fill(); }

  private lukis(t: number) {
    const { g, lihat } = this, ayun = Math.sin(t * 0.9) * 5, hx = lihat.x * 3, hy = lihat.y * 2;
    g.lineCap = g.lineJoin = 'round';
    // kuncir samping yang berayun, lalu rambut belakang
    this.isi(RAMBUT, `M46 -34C92 -46 104 0 ${96 + ayun} 44C${94 + ayun} 76 ${78 + ayun * 2} 100 ${66 + ayun * 2} 116C${70 + ayun} 82 60 50 50 22z`);
    this.garis(KILAP, 5, `M70 -22C86 4 ${82 + ayun} 44 ${74 + ayun * 1.5} 78`);
    this.isi(RAMBUT, `M0 -84C-52 -84 -70 -44 -66 2C-64 34 ${-70 + ayun * 0.4} 54 -60 72C-44 80 -30 76 -24 66L24 66C36 76 50 74 58 64C66 40 66 20 66 0C70 -46 50 -84 0 -84z`);
    // leher dan yukata
    this.isi(TEDUH, 'M-12 44L12 44L13 78L0 92L-13 78z');
    this.isi(MERAH, 'M-14 64C-44 72 -76 80 -88 112L-96 190L96 190L88 112C76 80 44 72 14 64L0 90z');
    for (const [x, y] of [[-62, 112], [-42, 146], [58, 116], [40, 152], [-74, 160], [74, 164]] as const) for (let i = 0; i < 5; i++) this.bulat(PUTIH, x + 6 * Math.cos(i * 1.257), y + 6 * Math.sin(i * 1.257), 4, 4);
    for (const [w, tebal] of [[PEKAT, 15], [PUTIH, 8]] as const) { this.garis(w, tebal, 'M17 64L-3 98'); this.garis(w, tebal, 'M-17 64L4 104L12 190'); }
    g.save(); g.translate(hx * 0.5, hy * 0.5);
    // wajah
    this.garis(PEKAT, 3.5, 'M-34 42C-22 53 -9 59 0 59C9 59 22 53 34 42');
    this.isi(KULIT, 'M-48 -26C-52 10 -47 30 -34 42C-22 53 -9 59 0 59C9 59 22 53 34 42C47 30 52 10 48 -26z');
    this.isi(TEDUH, 'M-48 -26L48 -26L47 -14C20 -24 -20 -24 -47 -14z');
    this.bulat(PIPI, -30 + hx, 31 + hy, 8, 3.6); this.bulat(PIPI, 30 + hx, 31 + hy, 8, 3.6);
    const f = t % 4.6, buka = f < 0.18 ? Math.abs(f - 0.09) / 0.09 : 1;
    for (const m of [-1, 1]) {
      const x = m * 23 + hx, y = 9 + hy;
      if (buka > 0.35) {
        this.bulat(PUTIH, x, y, 13.5, 16.5 * buka);
        this.bulat(PEKAT, x + lihat.x * 3.6, y + 1 + lihat.y * 3, 10.4, 15 * buka);
        this.bulat(MERAH, x + lihat.x * 3.6, y + 7.5 + lihat.y * 3, 7.4, 6.6 * buka);
        this.bulat(PUTIH, x - 3.6 + lihat.x * 2.4, y - 5 + lihat.y * 2, 4.2, 5 * buka);
        this.bulat(PUTIH, x + 4 + lihat.x * 2.4, y + 9 + lihat.y * 2, 2.2, 2.4 * buka);
      }
      const a = y - 15 * buka + 8 * (1 - buka);
      this.garis(PEKAT, 4.6, `M${x - m * 13} ${a + 5}Q${x} ${a - 5} ${x + m * 14} ${a + 6}L${x + m * 18} ${a + 3}`);
      this.garis(TINTA, 2.4, `M${x - m * 8} ${y - 26}Q${x + m * 2} ${y - 31} ${x + m * 13} ${y - 26}`);
    }
    this.garis(TEDUH, 3, `M${hx * 1.4} ${27 + hy}l1 2`);
    this.isi(MERAHTUA, `M${-9 + hx} ${38 + hy}Q${hx} ${41 + hy} ${9 + hx} ${38 + hy}Q${7 + hx} ${50 + hy} ${hx} ${50 + hy}Q${-7 + hx} ${50 + hy} ${-9 + hx} ${38 + hy}z`);
    // poni dan rambut samping
    this.isi(TINTA, `M0 -86C-50 -86 -66 -50 -58 -4L-54 26Q-48 6 -45 -18L-36 -9Q-30 -20 -28 -34L-15 -11Q-7 -22 -5 -36L9 -12Q16 -22 18 -35L32 -9Q39 -16 44 -22Q48 6 53 26L58 -4C66 -50 50 -86 0 -86z`);
    this.garis(KILAP, 5.5, 'M-42 -46Q-24 -62 -4 -60'); this.garis(KILAP, 5.5, 'M10 -58Q24 -55 34 -46');
    this.isi(TINTA, `M-56 -8C-62 20 ${-60 + ayun * 0.3} 46 ${-50 + ayun * 0.5} 66C-44 44 -46 18 -44 -6z`); this.isi(TINTA, `M56 -8C62 20 ${58 + ayun * 0.3} 46 ${50 + ayun * 0.5} 66C44 44 46 18 44 -6z`);
    this.garis(RAMBUT, 2.6, 'M-38 -20Q-36 -44 -22 -64'); this.garis(RAMBUT, 2.6, 'M-12 -22Q-10 -46 -4 -66'); this.garis(RAMBUT, 2.6, 'M12 -22Q16 -44 12 -66'); this.garis(RAMBUT, 2.6, 'M36 -20Q38 -44 28 -62');
    // topeng rubah di sisi kepala
    g.save(); g.translate(-46, -66); g.rotate(-0.42);
    this.isi(PEKAT, 'M-30 -40L-10 -24Q0 -27 10 -24L30 -40Q35 -4 21 14Q10 32 0 34Q-10 32 -21 14Q-35 -4 -30 -40z');
    this.isi(PUTIH, 'M-26 -32L-9 -19Q0 -22 9 -19L26 -32Q29 -4 17 11Q8 27 0 29Q-8 27 -17 11Q-29 -4 -26 -32z');
    this.isi(MERAHTUA, 'M-23 -25L-13 -15L-21 -9z'); this.isi(MERAHTUA, 'M23 -25L13 -15L21 -9z');
    this.garis(PEKAT, 4.4, 'M-17 0Q-10 -5 -5 4'); this.garis(PEKAT, 4.4, 'M17 0Q10 -5 5 4');
    this.garis(MERAHTUA, 4, 'M0 -17L0 -8'); this.bulat(PEKAT, 0, 22, 4, 3.4);
    g.restore();
    // bunga di pangkal kuncir
    g.save(); g.translate(50, -44); g.rotate(Math.sin(t * 0.7) * 0.08);
    for (let i = 0; i < 5; i++) this.bulat(PUTIH, 13 * Math.cos(i * 1.257 - 1.57), 13 * Math.sin(i * 1.257 - 1.57), 9.5, 9.5);
    for (let i = 0; i < 5; i++) this.garis(TEDUH, 2.5, `M0 0L${17 * Math.cos(i * 1.257 - 0.94)} ${17 * Math.sin(i * 1.257 - 0.94)}`);
    this.bulat(MERAHTUA, 0, 0, 6.5, 6.5);
    g.restore(); g.restore();
  }
}
