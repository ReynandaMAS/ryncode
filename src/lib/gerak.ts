import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
export { gsap, ScrollTrigger, SplitText, useGSAP };

/** true kalau pengunjung meminta animasi dikurangi. */
export const diam = matchMedia('(prefers-reduced-motion:reduce)').matches;
export const bisaHover = matchMedia('(hover:hover)').matches;

/** true selama berpindah halaman, supaya animasi latar berhenti dulu. */
export const pindah = { jalan: false, tertutup: false };
export const kursor = { x: innerWidth / 2, y: innerHeight / 2, aktif: false };
let jeda = 0;
addEventListener('pointermove', e => {
  kursor.x = e.clientX; kursor.y = e.clientY; kursor.aktif = e.pointerType === 'mouse';
  clearTimeout(jeda); jeda = window.setTimeout(() => { kursor.aktif = false; }, 3500);
}, { passive: true });
document.documentElement.addEventListener('pointerleave', () => { kursor.aktif = false; });

export const lenis = diam ? null : new Lenis({ lerp: 0.085, wheelMultiplier: 1.05 });
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
let terakhir = -1e9;
addEventListener('scroll', () => { terakhir = performance.now(); }, { passive: true });
/** true selama halaman bergerak, sampai sesaat setelah berhenti. */
export const menggulir = () => performance.now() - terakhir < 90;
history.scrollRestoration = 'manual';
export const keAtas = (halus = false) => {
  if (lenis) lenis.scrollTo(0, halus ? { duration: 1.4 } : { immediate: true, force: true });
  else scrollTo(0, 0);
};
