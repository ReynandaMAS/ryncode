import type { CSSProperties } from 'react';
import type { Menu } from '../tipe';
import { useSitus } from '../lib/situs';
import { berkas } from '../lib/alamat';
import { Berikutnya, Naik } from '../komponen/Bagian';
import { KataKinetik } from '../komponen/KataKinetik';
import { Tautan } from '../komponen/Tautan';
import { Teks } from '../komponen/Teks';

export function Kontak({ menu }: { menu: Extract<Menu, { jenis: 'kontak' }> }) {
  const { isi } = menu, { menus } = useSitus();
  return (
    <div className="blue">
      <section className="full">
        <h1><span className="lead" style={{ display: 'block' }}>{isi.pembuka}</span><span className="sr">{isi.kata_besar}</span><KataKinetik teks={isi.kata_besar} /></h1>
        <Naik className="two" tunda={0.45}>
          <div>
            <a className="mail" href={`mailto:${isi.email}`}>{isi.email}</a>
            <div className="soc">{isi.tautan.map(t => <a key={t.nama} className="go" href={berkas(t.url)}>{t.nama}</a>)}</div>
          </div>
          <p><Teks>{isi.kalimat}</Teks></p>
        </Naik>
      </section>
      {menus.at(-1) !== menu && <Berikutnya menu={menu} />}
    </div>
  );
}

export const Hilang = () => (
  <section className="full">
    <h1><span className="sr">404</span><KataKinetik teks="404" /></h1>
    <Naik className="two" tunda={0.45}>
      <p>Halaman ini tidak ada, atau belum ditambahkan di config.json.</p>
      <Tautan className="go" style={{ '--t': '#e8ecf1', '--k': '#12171e' } as CSSProperties} ke="/">Kembali ke awal</Tautan>
    </Naik>
  </section>
);
