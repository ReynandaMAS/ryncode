import { diam, gsap, kursor } from './gerak';

interface Huruf { el: HTMLSpanElement; t: number; a: number; d: number }
const jepit = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * Kata yang hurufnya melebar di dekat kursor. Lebar font berjalan dari 62 sampai 125
 * dan dihitung ulang tiap frame, sehingga kata selalu pas memenuhi barisnya.
 */
export class Kinetik {
  private huruf: Huruf[];
  private lebar = 0; private ukuran = 0; private penuh = 0; private dekat = 0;

  constructor(private el: HTMLElement, teks: string) {
    el.textContent = '';
    this.huruf = [...teks.trim().toUpperCase()].map(c => {
      const s = document.createElement('span');
      s.textContent = c === ' ' ? '\u00a0' : c;
      el.append(s);
      return { el: s, t: 0.4, a: 0, d: 0 };
    });
    this.pas();
  }

  private jumlah(f: (h: Huruf, i: number) => number) { return this.huruf.reduce((n, h, i) => n + h.a + h.d * f(h, i), 0); }

  pas() {
    const W = this.el.clientWidth;
    if (!W) return;
    this.lebar = W;
    this.el.style.fontSize = '100px';
    const ukur = (v: number) => {
      for (const h of this.huruf) { h.el.style.fontVariationSettings = `"wdth" ${v}`; h.el.style.width = 'auto'; }
      return this.huruf.map(h => h.el.getBoundingClientRect().width / 100);
    };
    const sempit = ukur(62), luas = ukur(125);
    this.huruf.forEach((h, i) => { h.a = sempit[i]!; h.d = luas[i]! - sempit[i]!; });
    this.ukuran = Math.min(W / this.jumlah(() => 0.42), innerHeight * (this.huruf.length < 4 ? 0.62 : 0.42));
    this.penuh = Math.min(W, this.ukuran * this.jumlah(() => 0.8));
    this.el.style.fontSize = `${this.ukuran}px`;
    this.gambar(performance.now() / 1000, true);
  }

  gambar(waktu: number, langsung = false) {
    if (!this.lebar) return;
    const r = this.el.getBoundingClientRect();
    if (!langsung && (r.bottom < 0 || r.top > innerHeight)) return;
    const dekat = kursor.aktif ? Math.max(0, 1 - Math.max(0, r.top - kursor.y, kursor.y - r.bottom) / (innerHeight * 0.55)) : 0;
    this.dekat += (dekat - this.dekat) * 0.06;
    let x = 0;
    const mau = this.huruf.map((h, i) => {
      const w = (h.a + h.d * h.t) * this.ukuran, c = r.left + x + w / 2;
      x += w;
      const d = (c - kursor.x) / (this.lebar * 0.17);
      const ombak = diam ? 0 : 0.3 * Math.sin(waktu * 0.9 - i * 0.75);
      return 1.15 * this.dekat * Math.exp(-d * d) + ombak * (1 - this.dekat * 0.8);
    });
    let lo = -2, hi = 2; // mencari geseran bersama dengan membagi dua
    const target = this.penuh / this.ukuran;
    for (let k = 0; k < 18; k++) {
      const m = (lo + hi) / 2;
      if (this.jumlah((_, i) => jepit(mau[i]! + m)) > target) hi = m; else lo = m;
    }
    this.huruf.forEach((h, i) => {
      h.t += (jepit(mau[i]! + lo) - h.t) * (langsung ? 1 : 0.11);
      h.el.style.fontVariationSettings = `"wdth" ${(62 + 63 * h.t).toFixed(2)}`;
      h.el.style.width = `${((h.a + h.d * h.t) * this.ukuran).toFixed(2)}px`;
    });
  }

  masuk(tunda: number) {
    if (diam || !this.lebar) return;
    gsap.from(this.huruf.map(h => h.el), { yPercent: 115, opacity: 0, duration: 1.3, ease: 'expo.out', stagger: this.huruf.length > 12 ? 0.025 : 0.055, delay: tunda });
  }
}
