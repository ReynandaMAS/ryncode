import { useRef, type ReactNode } from 'react';
import type { Blok, Menu, Tulisan } from '../tipe';
import { berkas } from '../lib/alamat';
import { diam, gsap, SplitText, useGSAP } from '../lib/gerak';
import { Berikutnya, Info, Kaki, Panah } from '../komponen/Bagian';
import { DaftarBlok } from '../komponen/Blok';
import { Tautan } from '../komponen/Tautan';
import { Teks } from '../komponen/Teks';

/** Halaman teks: judul muncul per baris, gambar membuka, dan garis sejauh mana sudah dibaca. */
function Bacaan({ judul, ringkasan, gambar, blok, atas, info, lang }: { judul: string; ringkasan?: string; gambar?: string; blok: Blok[]; atas?: ReactNode; info?: ReactNode; lang?: string }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.fromTo('.read', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.body', start: 'top 80%', end: 'bottom 80%', scrub: diam ? true : 0.4 } });
    if (diam) return;
    const s = new SplitText('h1', { type: 'lines', mask: 'lines', linesClass: 'ln' });
    gsap.from(s.lines, { yPercent: 105, duration: 1.2, ease: 'expo.out', stagger: 0.09, delay: 0.15 });
    const kecil = gsap.utils.toArray('.back,.ahead p,.ahead .meta', ref.current);
    if (kecil.length) gsap.from(kecil, { opacity: 0, y: 24, duration: 1, ease: 'expo.out', stagger: 0.08, delay: 0.45 });
    if (gambar) gsap.fromTo('.cover', { clipPath: 'inset(12% 12% 0% 12% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'none', scrollTrigger: { trigger: '.cover', start: 'top 95%', end: 'top 25%', scrub: 0.6 } });
    for (const e of gsap.utils.toArray<HTMLElement>('.body > *', ref.current)) gsap.from(e, { opacity: 0, y: 28, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: e, start: 'top 94%' } });
  }, { scope: ref });
  return (
    <article ref={ref} lang={lang}>
      <div className="read" aria-hidden="true" />
      <header className="ahead">{atas}<h1>{judul}</h1>{ringkasan && <p><Teks>{ringkasan}</Teks></p>}{info}</header>
      {gambar && <div className="cover"><img src={berkas(gambar)} alt="" /></div>}
      <div className="body"><DaftarBlok blok={blok} /></div>
    </article>
  );
}

export function HalamanTulisan({ menu, tulisan: t }: { menu: Extract<Menu, { jenis: 'blog' }>; tulisan: Tulisan }) {
  const semua = menu.isi.daftar, lanjut = semua[(semua.indexOf(t) + 1) % semua.length];
  return (
    <>
      <Bacaan lang="id" judul={t.judul} ringkasan={t.ringkasan} gambar={t.gambar} blok={t.isi} atas={<Tautan className="back" ke={menu.slug}>Semua tulisan</Tautan>} info={<Info t={t} />} />
      {lanjut && lanjut !== t && <Tautan className="next long" ke={`${menu.slug}/${lanjut.slug}`}><small>Tulisan berikutnya</small><span className="big">{lanjut.judul}<Panah /></span></Tautan>}
      <Kaki />
    </>
  );
}

export const HalamanBebas = ({ menu }: { menu: Extract<Menu, { jenis: 'halaman' }> }) => (
  <><Bacaan judul={menu.isi.judul || menu.label} ringkasan={menu.isi.ringkasan} gambar={menu.isi.gambar || undefined} blok={menu.isi.blok} /><Berikutnya menu={menu} /></>
);
