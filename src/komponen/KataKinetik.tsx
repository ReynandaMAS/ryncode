import { useRef } from 'react';
import { diam, gsap, useGSAP } from '../lib/gerak';
import { Kinetik } from '../lib/kinetik';

export function KataKinetik({ teks, className = '', tunda = 0.1 }: { teks: string; className?: string; tunda?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const el = ref.current!, k = new Kinetik(el, teks);
    k.masuk(tunda);
    const tik = (t: number) => k.gambar(t), pas = () => k.pas();
    if (!diam) gsap.ticker.add(tik);
    addEventListener('resize', pas);
    return () => { gsap.ticker.remove(tik); removeEventListener('resize', pas); };
  }, { scope: ref, dependencies: [teks] });
  return <span ref={ref} className={`kin ${className}`} aria-hidden="true" />;
}
