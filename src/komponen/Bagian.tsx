import { useRef, type ReactNode } from 'react';
import type { Menu, Tulisan } from '../tipe';
import { diam, gsap, SplitText, useGSAP } from '../lib/gerak';
import { keMenu, useSitus } from '../lib/situs';
import { menitBaca } from './Blok';
import { Tautan } from './Tautan';

export const Panah = () => <svg aria-hidden="true" viewBox="0 0 60 60"><path d="M4 30h50M32 8l22 22-22 22" fill="none" stroke="currentColor" strokeWidth="8" /></svg>;
export const Kaki = () => <footer className="foot">{useSitus().situs.footer}</footer>;

export function Berikutnya({ menu }: { menu: Menu }) {
  const d = useSitus(), n = d.menus[d.menus.indexOf(menu) + 1];
  return <>{n && <Tautan className="next" ke={keMenu(d, n)}><small>Next page</small><span className="big">{n.label}<Panah /></span></Tautan>}<Kaki /></>;
}

export function Kepala({ children }: { children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    if (diam) return;
    const s = new SplitText(ref.current, { type: 'chars' });
    gsap.from(s.chars, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.035, delay: 0.1 });
  }, { scope: ref });
  return <header className="head"><h1 ref={ref} className="big">{children}</h1></header>;
}

/** Isi yang naik perlahan saat masuk layar. */
export function Naik({ children, tunda = 0, className = '' }: { children: ReactNode; tunda?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (!diam) gsap.from(ref.current, { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', delay: tunda, scrollTrigger: { trigger: ref.current, start: 'top 92%' } });
  }, { scope: ref });
  return <div ref={ref} className={className}>{children}</div>;
}

export const Info = ({ t }: { t: Tulisan }) => <span className="meta">{t.kategori}, {menitBaca(t)} menit baca</span>;
