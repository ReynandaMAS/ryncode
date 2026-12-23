import type { ReactNode } from 'react';
import type { BlokSketsa } from '../tipe';

const ulang = (n: number, isi: (i: number) => ReactNode) => Array.from({ length: n }, (_, i) => isi(i));

/** Bagian halaman dari atas ke bawah, beserta porsi tingginya. */
const BAGIAN: [BlokSketsa, number, (nama: string) => ReactNode][] = [
  ['hero', 3, nama => <><div className="s-t"><b>{nama || 'Nama usahamu'}</b><i /><i className="p" /><em /></div><u /></>],
  ['kasir', 4, () => <><div className="s-g">{ulang(6, i => <u key={i} />)}</div><div className="s-t s-k"><i /><i /><i className="p" /><em /></div></>],
  ['poin', 1.5, () => ulang(3, i => <div className="s-t" key={i}><s /><i /><i className="p" /></div>)],
  ['produk', 2.6, () => ulang(4, i => <div className="s-p" key={i}><u /><i /><i className="p" /></div>)],
  ['teks', 1.4, () => ulang(2, i => <div className="s-t" key={i}><i /><i /><i className="p" /></div>)],
  ['galeri', 2, () => ulang(3, i => <u key={i} />)],
  ['tabel', 2.2, () => <div className="s-r">{ulang(4, i => <div key={i}><i /><i /><i /><s /></div>)}</div>],
  ['grafik', 2, () => ulang(9, i => <s key={i} style={{ height: `${[35, 52, 44, 63, 58, 74, 66, 88, 100][i]}%` }} />)],
  ['bayar', 1.2, () => <>{ulang(3, i => <span key={i} />)}<em /></>],
  ['blog', 1.6, () => ulang(2, i => <div className="s-b" key={i}><u /><div className="s-t"><i /><i className="p" /></div></div>)],
  ['form', 2.4, () => <div className="s-t"><span /><span /><em /></div>],
  ['peta', 1.8, () => <><svg viewBox="0 0 300 80" preserveAspectRatio="xMidYMid slice"><path d="M-10 62 90 40 160 58 310 20M70-10 104 90M190-10 172 90M248-10 262 90" fill="none" stroke="#fff" strokeWidth="6" /></svg><s /></>],
];

/** Sketsa browser. Semua bagian selalu ada, yang dipilih melebar dari tinggi nol. */
export function Sketsa({ nama, pakai }: { nama: string; pakai: Set<BlokSketsa> }) {
  const alamat = nama.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '').slice(0, 24) || 'namausahamu';
  const ada = (b: BlokSketsa) => (pakai.has(b) ? ' ada' : '');
  return (
    <div className="sk" aria-hidden="true">
      <div className="sk-bar mono">{alamat}.com</div>
      <div className="sk-nav"><b /><i /><i /><i /><em className={ada('masuk')}>Masuk</em></div>
      <div className="sk-isi">
        {BAGIAN.map(([b, porsi, gambar]) => <section key={b} className={`s-${b}${ada(b)}`} style={{ flexGrow: pakai.has(b) ? porsi : 0 }}><div>{gambar(nama.trim())}</div></section>)}
      </div>
      <div className="sk-kaki"><i /><i /></div>
      <div className={`sk-chat${ada('chat')}`}><svg viewBox="0 0 24 24"><path d="M4 4h16v12H10l-5 4v-4H4z" /></svg></div>
    </div>
  );
}
