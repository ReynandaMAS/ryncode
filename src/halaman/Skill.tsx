import { useRef } from 'react';
import type { Menu, Skill as TSkill } from '../tipe';
import { diam, gsap, useGSAP } from '../lib/gerak';
import { useSitus } from '../lib/situs';
import { Berikutnya, Kepala } from '../komponen/Bagian';
import { Teks } from '../komponen/Teks';

function Kotak({ s }: { s: TSkill }) {
  const jalur = useSitus().ikon[s.ikon ?? s.nama];
  return (
    <li>
      {jalur ? <svg aria-hidden="true" viewBox="0 0 24 24"><path d={jalur} /></svg> : <span className="ltr" aria-hidden="true">{s.nama[0]}</span>}
      <div><b>{s.nama}</b>{s.dipakai && <small>{s.dipakai}</small>}</div>
    </li>
  );
}

export function Skill({ menu }: { menu: Extract<Menu, { jenis: 'skill' }> }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (diam) return;
    for (const g of gsap.utils.toArray<HTMLElement>('.grp', ref.current)) {
      gsap.from(g.querySelectorAll('h2,li'), { opacity: 0, y: 44, duration: 1.1, ease: 'expo.out', stagger: 0.035, clearProps: 'transform', scrollTrigger: { trigger: g, start: 'top 88%' } });
    }
  }, { scope: ref });
  return (
    <>
      <Kepala>{menu.label}</Kepala>
      {menu.isi.catatan && <p className="note"><Teks>{menu.isi.catatan}</Teks></p>}
      <div ref={ref}>
        {menu.isi.kategori.map(k => (
          <section className="grp" key={k.nama}><h2>{k.nama}</h2><ul>{k.daftar.map(x => { const s = typeof x === 'string' ? { nama: x } : x; return <Kotak key={s.nama} s={s} />; })}</ul></section>
        ))}
      </div>
      <Berikutnya menu={menu} />
    </>
  );
}
