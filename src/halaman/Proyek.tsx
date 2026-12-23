import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Menu, Proyek as TProyek } from '../tipe';
import { berkas } from '../lib/alamat';
import { bisaHover, diam, gsap, pindah, ScrollTrigger, useGSAP } from '../lib/gerak';
import { Motif } from '../lib/motif';
import { Berikutnya, Kepala } from '../komponen/Bagian';
import { Teks } from '../komponen/Teks';

const domain = (u?: string) => { try { return u ? new URL(u).host : ''; } catch { return ''; } };

function Kartu({ p }: { p: TProyek }) {
  const latar = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const m = new Motif(latar.current!, p.motif, p.warna_teks ?? '#fff', p.warna_motif ?? '#d9977a');
    const tik = (t: number) => m.gambar(t), pas = () => m.pas();
    if (!diam) gsap.ticker.add(tik);
    addEventListener('resize', pas);
    return () => { gsap.ticker.remove(tik); removeEventListener('resize', pas); m.buang(); };
  }, [p]);
  return (
    <article className="card" style={{ '--k': p.warna ?? '#40607f', '--t': p.warna_teks ?? '#fff' } as CSSProperties}>
      <canvas className="motif" ref={latar} aria-hidden="true" />
      <a className="shot" href={berkas(p.situs ?? p.github ?? '#')} tabIndex={-1} aria-hidden="true">
        <span className="bar mono">{domain(p.situs) || p.nama}</span>
        <img src={berkas(p.gambar)} width={1200} height={750} alt="" />
      </a>
      <div>
        <h2>{p.nama}</h2><p><Teks>{p.deskripsi}</Teks></p><p className="mono">{p.teknologi}</p>
        {p.situs && <a className="go" href={berkas(p.situs)}>Visit site</a>}
        {p.github && <a className="go o" href={berkas(p.github)}>GitHub</a>}
      </div>
      <span className="redup" aria-hidden="true" />
    </article>
  );
}

function Tumpukan({ daftar }: { daftar: TProyek[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP((_, amankan) => {
    if (diam) return;
    const kartu = gsap.utils.toArray<HTMLElement>('.card', ref.current);
    gsap.from(ref.current, { opacity: 0, duration: 0.7, clearProps: 'opacity' });
    const lepas = kartu.map((k, i) => {
      const lanjut = kartu[i + 1];
      if (lanjut) gsap.timeline({ scrollTrigger: { trigger: lanjut, start: () => `top ${Math.min(innerHeight, k.offsetHeight + 20)}`, end: 'top top', scrub: true } }).fromTo(k, { scale: 1 }, { scale: 0.92, ease: 'none', immediateRender: false }, 0).fromTo(k.querySelector('.redup'), { opacity: 0 }, { opacity: 0.55, ease: 'none', immediateRender: false }, 0);
      gsap.fromTo(k.querySelector('.shot'), { transformPerspective: 1400, rotateX: 28, rotateY: -14, scale: 0.8 }, { rotateX: 0, rotateY: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: k, start: 'top bottom', end: 'top 10%', scrub: 0.7 } });
      if (!bisaHover) return () => {};
      const im = k.querySelector('img'); // gambar condong pelan ke arah kursor
      gsap.set(im, { scale: 1.03 });
      const x = gsap.quickTo(im, 'x', { duration: 1, ease: 'power3' }), y = gsap.quickTo(im, 'y', { duration: 1, ease: 'power3' });
      const gerak = amankan!((e: PointerEvent) => { x((e.clientX / innerWidth - 0.5) * -14); y((e.clientY / innerHeight - 0.5) * -10); }) as unknown as (e: PointerEvent) => void;
      k.addEventListener('pointermove', gerak);
      return () => k.removeEventListener('pointermove', gerak);
    });
    ScrollTrigger.create({ trigger: ref.current, start: 'top top', end: 'bottom bottom', onToggle: s => { pindah.tertutup = s.isActive; } });
    ScrollTrigger.refresh();
    return () => { pindah.tertutup = false; lepas.forEach(f => f()); };
  }, { scope: ref });
  return <div className="stack" ref={ref}>{daftar.map(p => <Kartu key={p.nama} p={p} />)}</div>;
}

export function Proyek({ menu }: { menu: Extract<Menu, { jenis: 'proyek' }> }) {
  const { kelompok } = menu.isi, [pilih, setPilih] = useState(0), k = kelompok[pilih];
  return (
    <>
      <Kepala>{menu.label}</Kepala>
      {kelompok.length > 1 && (
        <div className="tabs" role="group" aria-label={menu.label}>
          {kelompok.map((x, i) => <button key={x.nama} type="button" aria-pressed={i === pilih} onClick={() => setPilih(i)}>{x.nama}</button>)}
        </div>
      )}
      {k && (k.daftar.length ? <Tumpukan key={pilih} daftar={k.daftar} /> : <div className="empty"><h2>{k.kosong ?? 'Nothing here yet'}</h2></div>)}
      <Berikutnya menu={menu} />
    </>
  );
}
