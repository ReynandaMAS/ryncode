import { useRef } from 'react';
import type { Menu } from '../tipe';
import { berkas } from '../lib/alamat';
import { diam, gsap, useGSAP } from '../lib/gerak';
import { Berikutnya, Info, Kepala } from '../komponen/Bagian';
import { Tautan } from '../komponen/Tautan';

export function Blog({ menu }: { menu: Extract<Menu, { jenis: 'blog' }> }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (diam) return;
    gsap.utils.toArray<HTMLElement>('.post', ref.current).forEach((p, i) => {
      gsap.from(p, { opacity: 0, y: 90, duration: 1.2, ease: 'expo.out', delay: i ? 0 : 0.3, scrollTrigger: { trigger: p, start: 'top 96%' } });
      gsap.fromTo(p.querySelector('.art img'), { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }, { scope: ref });
  return (
    <>
      <Kepala>{menu.label}</Kepala>
      <div className="posts" lang="id" ref={ref}>
        {menu.isi.daftar.map((t, i) => (
          <Tautan key={t.slug} className={`post${i ? '' : ' top'}`} ke={`${menu.slug}/${t.slug}`}>
            <span className="art">{t.gambar && <img src={berkas(t.gambar)} alt="" />}</span>
            <span className="txt"><Info t={t} /><b>{t.judul}</b><span className="sum">{t.ringkasan}</span></span>
          </Tautan>
        ))}
      </div>
      <Berikutnya menu={menu} />
    </>
  );
}
