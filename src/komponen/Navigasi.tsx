import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Menu } from '../tipe';
import { bisaHover, diam, gsap, lenis, useGSAP } from '../lib/gerak';
import { keMenu, useSitus } from '../lib/situs';
import { Tautan } from './Tautan';

export function Navigasi({ aktif, alamat }: { aktif?: Menu; alamat: string }) {
  const d = useSitus(), ref = useRef<HTMLElement>(null), pil = useRef<HTMLElement>(null);
  const [buka, setBuka] = useState(false), [naik, setNaik] = useState(false);

  // sembunyi saat menggulir turun, muncul lagi saat naik
  useEffect(() => {
    let y0 = scrollY;
    const f = () => { if (Math.abs(scrollY - y0) > 6) { setNaik(scrollY > y0 && scrollY > 200); y0 = scrollY; } };
    addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
  useEffect(() => { setBuka(false); setNaik(false); }, [alamat]);
  useEffect(() => {
    if (!buka) return;
    lenis?.stop();
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape') setBuka(false); };
    addEventListener('keydown', f);
    return () => { removeEventListener('keydown', f); lenis?.start(); };
  }, [buka]);

  const geser = (a?: HTMLElement | null) => {
    const t = a ?? ref.current?.querySelector<HTMLElement>('[aria-current]');
    if (!t) gsap.to(pil.current, { width: 0, duration: diam ? 0 : 0.4, overwrite: true });
    else if (t.offsetWidth) gsap.to(pil.current, { x: t.offsetLeft, width: t.offsetWidth, duration: diam ? 0 : 0.6, ease: 'expo.out', overwrite: true });
  };
  useGSAP(() => {
    geser();
    const f = () => geser();
    void document.fonts.ready.then(f);
    addEventListener('resize', f);
    return () => removeEventListener('resize', f);
  }, { dependencies: [aktif] });

  return (
    <>
      <header className={`nav${naik && !buka ? ' up' : ''}`}>
        <Tautan className="logo" ke="/">{d.situs.logo}</Tautan>
        <nav className="links" aria-label="Main" ref={ref} onPointerLeave={() => geser()}>
          <i className="pill" ref={pil} />
          {d.menus.map(m => <Tautan key={m.slug} ke={keMenu(d, m)} aria-current={m === aktif ? 'page' : undefined} onPointerEnter={e => { if (bisaHover) geser(e.currentTarget); }}>{m.label}</Tautan>)}
        </nav>
        <button className="burger" type="button" aria-expanded={buka} onClick={() => setBuka(!buka)}>{buka ? 'Close' : 'Menu'}</button>
      </header>
      <nav className={`sheet${buka ? ' open' : ''}`} aria-label="Menu">
        {d.menus.map((m, i) => <Tautan key={m.slug} style={{ '--i': i } as CSSProperties} ke={keMenu(d, m)} onClick={() => setBuka(false)}>{m.label}</Tautan>)}
      </nav>
    </>
  );
}
