import { useRef, useState, type CSSProperties } from 'react';
import type { Menu } from '../tipe';
import { berkas } from '../lib/alamat';
import { bisaHover, diam, gsap, lenis, useGSAP } from '../lib/gerak';
import { Berikutnya, Kepala } from '../komponen/Bagian';

export function Sertifikat({ menu }: { menu: Extract<Menu, { jenis: 'sertifikat' }> }) {
  const { daftar } = menu.isi;
  const ref = useRef<HTMLDivElement>(null), dialog = useRef<HTMLDialogElement>(null);
  const [buka, setBuka] = useState(0), aktif = daftar[buka];

  useGSAP(() => {
    if (diam) return;
    gsap.from('.certs li', { opacity: 0, y: 70, duration: 1.1, ease: 'expo.out', stagger: 0.06, delay: 0.25 });
    if (!bisaHover) return;
    const q = gsap.utils.selector(ref), kotak = q('.certs')[0] as HTMLElement, layang = q('.float')[0] as HTMLElement, pita = layang.firstElementChild;
    const x = gsap.quickTo(layang, 'x', { duration: 0.7, ease: 'power3' }), y = gsap.quickTo(layang, 'y', { duration: 0.7, ease: 'power3' }), r = gsap.quickTo(layang, 'rotation', { duration: 0.9, ease: 'power3' });
    let px = 0;
    const gerak = (e: PointerEvent) => {
      const w = layang.offsetWidth, h = layang.offsetHeight;
      x(Math.min(innerWidth - w - 24, e.clientX + 40)); y(gsap.utils.clamp(16, innerHeight - h - 16, e.clientY - h / 2));
      r(gsap.utils.clamp(-9, 9, (e.clientX - px) * 0.5)); px = e.clientX;
      const i = (e.target as Element).closest<HTMLElement>('button')?.dataset.i;
      if (i && i !== layang.dataset.i) { layang.dataset.i = i; gsap.to(pita, { yPercent: (-Number(i) * 100) / daftar.length, duration: 0.8, ease: 'expo.out', overwrite: true }); }
    };
    const masuk = (e: PointerEvent) => { gsap.set(layang, { x: e.clientX + 40, y: e.clientY - 120 }); gsap.fromTo(layang, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'expo.out', overwrite: 'auto' }); };
    const keluar = () => { gsap.to(layang, { autoAlpha: 0, scale: 0.6, duration: 0.4, overwrite: 'auto' }); };
    kotak.addEventListener('pointermove', gerak); kotak.addEventListener('pointerenter', masuk); kotak.addEventListener('pointerleave', keluar);
    return () => { kotak.removeEventListener('pointermove', gerak); kotak.removeEventListener('pointerenter', masuk); kotak.removeEventListener('pointerleave', keluar); };
  }, { scope: ref });

  const { contextSafe } = useGSAP({ scope: ref });
  const tampilkan = contextSafe((i: number) => {
    setBuka(i); dialog.current!.showModal(); lenis?.stop();
    if (diam) return;
    gsap.set('.float', { autoAlpha: 0 });
    gsap.fromTo('dialog img', { scale: 0.8, y: 70, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.9, ease: 'expo.out' });
  });
  const tutup = () => dialog.current!.close();

  return (
    <>
      <Kepala>{menu.label}</Kepala>
      <div ref={ref}>
        <ul className="certs">
          {daftar.map((s, i) => (
            <li key={s.nama}><button type="button" data-i={i} onClick={() => tampilkan(i)}><img src={berkas(s.gambar)} alt="" /><b>{s.nama}</b><span className="mono">{s.penerbit}, {s.tanggal}</span></button></li>
          ))}
        </ul>
        <div className="float" aria-hidden="true"><div style={{ '--n': daftar.length || 1 } as CSSProperties}>{daftar.map(s => <img key={s.nama} src={berkas(s.gambar)} alt="" />)}</div></div>
        <dialog ref={dialog} aria-label="Certificate" onClose={() => lenis?.start()} onClick={e => { if (e.target === e.currentTarget) tutup(); }}>
          {aktif && <>
            <img src={berkas(aktif.gambar)} alt={`Certificate: ${aktif.nama}`} />
            <div><a className="go" style={{ '--t': '#e8ecf1', '--k': '#12171e' } as CSSProperties} href={berkas(aktif.asli ?? aktif.gambar)} target="_blank" rel="noopener">Open full size</a><button className="go o" type="button" onClick={tutup}>Close</button></div>
          </>}
        </dialog>
      </div>
      <Berikutnya menu={menu} />
    </>
  );
}
