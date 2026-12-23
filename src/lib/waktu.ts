import type { Riwayat } from '../tipe';

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** Bulan dihitung sebagai satu angka: tahun * 12 + bulan. */
const keAngka = (s: string) => { const [y = 0, m = 1] = s.split('-').map(Number); return y * 12 + m - 1; };
const bulanIni = () => { const d = new Date(); return d.getFullYear() * 12 + d.getMonth(); };

export interface Batang extends Riwayat { a: number; b: number; jalan: boolean; teks: string; lajur: number }

export function susunRiwayat(riwayat: Riwayat[]) {
  const teks = (v: number) => `${BULAN[v % 12]} ${Math.floor(v / 12)}`;
  const batang: Batang[] = riwayat.map(r => {
    const jalan = !r.selesai || /sekarang|now/i.test(r.selesai);
    const a = keAngka(r.mulai), b = jalan ? bulanIni() : keAngka(r.selesai!);
    const samaTahun = Math.floor(a / 12) === Math.floor(b / 12);
    return { ...r, a, b, jalan, lajur: 0, teks: jalan ? `${teks(a)} – now` : samaTahun ? `${BULAN[a % 12]} – ${teks(b)}` : `${teks(a)} – ${teks(b)}` };
  }).sort((x, y) => x.a - y.a);

  // lajur kosong pertama, dengan ruang sembilan bulan untuk nama
  const ujung: number[] = [];
  for (const j of batang) {
    let l = ujung.findIndex(e => e <= j.a);
    if (l < 0) l = ujung.length;
    ujung[l] = Math.max(j.b + 1, j.a + 9);
    j.lajur = l;
  }
  const dari = batang[0]?.a ?? bulanIni();
  const panjang = Math.max(bulanIni(), ...batang.map(j => j.b)) + 1 - dari;
  const tahun: number[] = [];
  for (let y = Math.floor(dari / 12) + 1; y * 12 < dari + panjang; y++) tahun.push(y);
  return { batang, dari, panjang, tahun, baris: Math.max(5, ujung.length) };
}
