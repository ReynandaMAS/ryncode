import { useEffect, useRef } from 'react';
import { diam, gsap } from '../lib/gerak';
import { Partikel } from '../lib/partikel';
import { useSitus } from '../lib/situs';

/** Partikel kode di belakang semua halaman. Dimatikan lewat "partikel": false di config.json. */
export function Latar() {
  const { situs } = useSitus(), ref = useRef<HTMLCanvasElement>(null), nyala = situs.partikel !== false;
  useEffect(() => {
    if (!nyala) return;
    const p = new Partikel(ref.current!, situs.partikel_kode ?? []);
    const tik = (t: number) => p.gambar(t), pas = () => p.pas(), klik = (e: PointerEvent) => p.dorong(e.clientX, e.clientY);
    addEventListener('resize', pas);
    if (!diam) { gsap.ticker.add(tik); addEventListener('pointerdown', klik, { passive: true }); }
    return () => { gsap.ticker.remove(tik); removeEventListener('resize', pas); removeEventListener('pointerdown', klik); };
  }, [nyala, situs]);
  return nyala ? <canvas ref={ref} className="latar" aria-hidden="true" /> : null;
}
