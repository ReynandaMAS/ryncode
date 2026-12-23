import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { Latar } from './komponen/Latar';
import { Navigasi } from './komponen/Navigasi';
import { HalamanBebas, HalamanTulisan } from './halaman/Bacaan';
import { Blog } from './halaman/Blog';
import { Hilang, Kontak } from './halaman/Kontak';
import { Jasa } from './halaman/Jasa';
import { Profil } from './halaman/Profil';
import { Proyek } from './halaman/Proyek';
import { Sertifikat } from './halaman/Sertifikat';
import { Skill } from './halaman/Skill';
import { rapikan } from './lib/alamat';
import { diam, gsap, keAtas, lenis, pindah, ScrollTrigger } from './lib/gerak';
import { Galat, pasangNama } from './lib/galat';
import { useSitus, type Rute } from './lib/situs';

/** Jenis menu di config.json menentukan komponen yang dipakai. */
function Isi({ rute }: { rute?: Rute }) {
  if (!rute) return <Hilang />;
  const { menu, tulisan } = rute;
  switch (menu.jenis) {
    case 'profil': return <Profil menu={menu} />;
    case 'skill': return <Skill menu={menu} />;
    case 'proyek': return <Proyek menu={menu} />;
    case 'sertifikat': return <Sertifikat menu={menu} />;
    case 'blog': return tulisan ? <HalamanTulisan menu={menu} tulisan={tulisan} /> : <Blog menu={menu} />;
    case 'jasa': return <Jasa menu={menu} />;
    case 'kontak': return <Kontak menu={menu} />;
    default: return <HalamanBebas menu={menu} />;
  }
}

export function App() {
  const d = useSitus(), tuju = rapikan(useLocation().pathname);
  const [tampil, setTampil] = useState(tuju); // halaman yang sedang digambar, berganti saat tirai menutup
  const [sibuk, setSibuk] = useState(false);
  const main = useRef<HTMLElement>(null), tirai = useRef<HTMLDivElement>(null), galat = useRef<Galat>(null);
  const rute = d.rute.get(tampil);
  const label = (r?: Rute) => r?.tulisan?.label ?? r?.tulisan?.judul ?? r?.menu.label ?? '404';

  useEffect(() => {
    if (tuju === tampil || sibuk) return;
    if (diam) { keAtas(); setTampil(tuju); return; }
    setSibuk(true); pindah.jalan = true; lenis?.stop();
    const p = tirai.current!.querySelector('path'), b = tirai.current!.querySelector('b')!, PECAH = 1.2;
    const baik = pasangNama(b, label(d.rute.get(tuju))), pesan = d.situs.pesan_error ?? [];
    if (pesan.length) { galat.current ??= new Galat(tirai.current!.querySelector('canvas')!, pesan); galat.current.siapkan(); }
    const tl = gsap.timeline({
      onUpdate: () => galat.current?.gambar(tl.time(), PECAH),
      onComplete: () => { gsap.set(tirai.current, { visibility: 'hidden' }); pindah.jalan = false; setSibuk(false); },
    });
    tl.set(tirai.current, { visibility: 'visible' })
      .set(p, { attr: { d: 'M0 100V100Q50 100 100 100V100z' } })
      .to(main.current, { y: -110, duration: 0.75, ease: 'power3.in' }, 0)
      .to(p, { attr: { d: 'M0 100V50Q50 0 100 50V100z' }, duration: 0.36, ease: 'power2.in' }, 0)
      .to(p, { attr: { d: 'M0 100V0Q50 0 100 0V100z' }, duration: 0.36, ease: 'power2.out' }, 0.36)
      .fromTo(b, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.45, ease: 'expo.out' }, 0.34)
      .to({ p: 0 }, { p: 1, duration: 0.6, ease: 'none', onUpdate() { baik((this.targets()[0] as { p: number }).p); } }, 0.34)
      .add(() => { lenis?.start(); keAtas(); flushSync(() => setTampil(tuju)); }, 1.02)
      .set(p, { attr: { d: 'M0 0V100Q50 100 100 100V0z' } }, PECAH)
      .to(b, { opacity: 0, y: -90, duration: 0.4, ease: 'power2.in' }, PECAH)
      .to(p, { attr: { d: 'M0 0V50Q50 0 100 50V0z' }, duration: 0.38, ease: 'power2.in' }, PECAH)
      .to(p, { attr: { d: 'M0 0V0Q50 0 100 0V0z' }, duration: 0.38, ease: 'power2.out' }, PECAH + 0.38)
      .to({}, { duration: 0.1 }, PECAH + 0.76);
  }, [tuju, tampil, sibuk]);

  useLayoutEffect(() => {
    document.title = tampil === '' ? d.situs.nama : `${rute?.tulisan?.judul ?? label(rute)}, ${d.situs.nama}`;
    lenis?.resize(); ScrollTrigger.refresh();
  }, [tampil]);

  return (
    <>
      <Latar />
      <Navigasi aktif={rute?.menu} alamat={tampil} />
      <main key={tampil} ref={main}><Isi rute={rute} /></main>
      <div className="curtain" aria-hidden="true" ref={tirai}><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path fill="#2b3d4e" d="M0 100V100Q50 100 100 100V100z" /></svg><canvas /><b /></div>
    </>
  );
}
