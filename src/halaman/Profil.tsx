import { useMemo, useRef, type CSSProperties } from 'react';
import type { Menu } from '../tipe';
import { berkas } from '../lib/alamat';
import { diam, gsap, SplitText, useGSAP } from '../lib/gerak';
import { buatPotret, type Potret } from '../lib/potret';
import { useSitus } from '../lib/situs';
import { susunRiwayat } from '../lib/waktu';
import { Berikutnya, Naik } from '../komponen/Bagian';
import { larik } from '../komponen/Blok';
import { KataKinetik } from '../komponen/KataKinetik';
import { Teks } from '../komponen/Teks';

type MenuProfil = Extract<Menu, { jenis: 'profil' }>;
let potret: Potret | null = null; // satu kanvas WebGL dipakai lagi setiap halaman ini dibuka
const KELAS = { kerja: 'w', pelatihan: 't', pendidikan: 'e' } as const;

function Hero({ isi }: { isi: MenuProfil['isi'] }) {
  const { nama } = useSitus().situs;
  const kata = nama.trim().split(/\s+/), tengah = Math.ceil(kata.length / 2);
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const p = (potret ??= buatPotret(berkas(isi.foto)));
    ref.current!.prepend(p.el); p.ukur(); p.mulai(0.15);
    gsap.ticker.add(p.gambar); addEventListener('resize', p.ukur);
    if (!diam) {
      gsap.from('.who,.roles', { opacity: 0, y: 30, duration: 1.2, ease: 'expo.out', delay: 0.7, stagger: 0.1 });
      gsap.to('h1', { yPercent: -60, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } });
    }
    return () => { gsap.ticker.remove(p.gambar); removeEventListener('resize', p.ukur); p.el.remove(); };
  }, { scope: ref });
  return (
    <section className="hero" ref={ref}>
      <div className="who"><p><Teks>{isi.kalimat}</Teks></p></div>
      <p className="roles mono">{isi.keahlian.map(k => <span key={k}>{k}<br /></span>)}</p>
      <h1>
        <span className="sr">{nama}</span>
        <KataKinetik className="wide" teks={nama} tunda={0.4} />
        <KataKinetik className="slim" teks={kata.slice(0, tengah).join(' ')} tunda={0.4} />
        <KataKinetik className="slim" teks={kata.slice(tengah).join(' ')} tunda={0.4} />
      </h1>
    </section>
  );
}

function Pernyataan({ isi }: { isi: MenuProfil['isi'] }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    if (diam) return;
    const s = new SplitText(ref.current, { type: 'words' });
    gsap.fromTo(s.words, { opacity: 0.13 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: ref.current, start: 'top 78%', end: 'bottom 42%', scrub: 0.6 } });
  }, { scope: ref });
  return (
    <section className="say">
      <h2 ref={ref}>{isi.pernyataan}</h2>
      <Naik>{larik(isi.tentang).map((t, i) => <p key={i}><Teks>{t}</Teks></p>)}</Naik>
    </section>
  );
}

function GarisWaktu({ isi }: { isi: MenuProfil['isi'] }) {
  const { batang, dari, panjang, tahun, baris } = useMemo(() => susunRiwayat(isi.riwayat ?? []), [isi.riwayat]);
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (diam) return;
    const q = gsap.utils.selector(ref), jalur = q('.track')[0] as HTMLElement, angka = q('.year')[0] as HTMLElement;
    const bulan = innerWidth < 861 ? 34 : gsap.utils.clamp(40, 52, innerWidth / 30);
    jalur.style.setProperty('--m', `${bulan}px`);
    const batangs = q('.job') as HTMLElement[];
    const jarak = () => {
      const kiri = parseFloat(getComputedStyle(jalur).paddingLeft), ujung = kiri + bulan * panjang;
      // pekerjaan yang baru mulai batangnya pendek, jadi sediakan ruang untuk tulisannya
      const tulisan = Math.max(...batangs.map(j => j.offsetLeft + Math.max(...[...j.querySelectorAll<HTMLElement>('b,small')].map(e => e.offsetWidth))));
      return Math.max(0, Math.max(ujung, tulisan) - innerWidth + innerWidth * 0.04);
    };
    // nama pada batang panjang tetap terlihat selama batangnya lewat
    const label = batangs.map(j => ({ j, k: [...j.querySelectorAll<HTMLElement>('b,small')] }));
    const geser = () => {
      const x = Number(gsap.getProperty(jalur, 'x'));
      for (const { j, k } of label) {
        const ruang = Math.max(0, j.offsetWidth - Math.max(...k.map(e => e.offsetWidth)) - 28);
        const s = gsap.utils.clamp(0, ruang, -(x + j.offsetLeft) + 24);
        for (const e of k) e.style.marginLeft = `${s}px`;
      }
    };
    const jalan = gsap.to(jalur, {
      x: () => -jarak(), ease: 'none', onUpdate: geser,
      scrollTrigger: {
        trigger: ref.current, pin: true, start: 'top top', end: () => `+=${jarak() * 0.85}`, scrub: 0.8, invalidateOnRefresh: true,
        onUpdate: t => { angka.textContent = String(Math.floor(Math.min(dari + panjang - 1, dari + (t.progress * jarak() + innerWidth * 0.6) / bulan) / 12)); },
      },
    });
    for (const j of batangs) {
      const st = { trigger: j, containerAnimation: jalan, start: 'left 88%' };
      gsap.from(j.querySelector('i'), { scaleX: 0, duration: 1, ease: 'expo.out', scrollTrigger: st });
      gsap.from(j.querySelectorAll('b,small'), { opacity: 0, y: 18, duration: 1, delay: 0.07, stagger: 0.07, ease: 'expo.out', scrollTrigger: st });
    }
  }, { scope: ref });
  if (!batang.length) return null;
  const gaya = (v: Record<`--${string}`, number>) => v as CSSProperties;
  return (
    <div>
      <section className="tl" ref={ref} style={gaya({ '--rows': baris, '--len': panjang })}>
        <h2>{isi.judul_riwayat}</h2>
        <div className="year" aria-hidden="true">{Math.floor(dari / 12)}</div>
        <ul className="track">
          {tahun.map(y => <li key={y} className="grid mono" style={gaya({ '--a': y * 12 - dari })}>{y}</li>)}
          {batang.map(j => (
            <li key={j.nama + j.mulai} className={`job ${KELAS[j.jenis ?? 'kerja']}${j.jalan ? ' now' : ''}`} style={gaya({ '--a': j.a - dari, '--n': j.b - j.a + 1, '--lane': j.lajur })}>
              <i /><b>{j.nama}</b><small>{j.peran}<br /><span className="mono">{j.teks}</span></small>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export const Profil = ({ menu }: { menu: MenuProfil }) => <><Hero isi={menu.isi} /><Pernyataan isi={menu.isi} /><GarisWaktu isi={menu.isi} /><Berikutnya menu={menu} /></>;
