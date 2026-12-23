import { useMemo, useRef, useState } from 'react';
import type { Menu, Proyek } from '../tipe';
import { berkas } from '../lib/alamat';
import { diam, gsap, lenis, useGSAP } from '../lib/gerak';
import { useSitus } from '../lib/situs';
import { Kaki, Naik } from '../komponen/Bagian';
import { KataKinetik } from '../komponen/KataKinetik';
import { Sketsa } from '../komponen/Sketsa';
import { Teks } from '../komponen/Teks';

const nomorWa = (s = '') => s.replace(/\D/g, '').replace(/^0/, '62');

export function Jasa({ menu }: { menu: Extract<Menu, { jenis: 'jasa' }> }) {
  const { isi } = menu, d = useSitus(), ref = useRef<HTMLDivElement>(null), susun = useRef<HTMLElement>(null);
  const [jenis, setJenis] = useState(0), [fitur, setFitur] = useState<string[]>([]);
  const [data, setData] = useState({ nama: '', waktu: '', budget: '', cerita: '' });
  const [salin, setSalin] = useState('Salin teksnya');
  const tulis = (k: keyof typeof data) => (e: { target: { value: string } }) => setData({ ...data, [k]: e.target.value });

  const proyek = useMemo(() => d.menus.flatMap(m => (m.jenis === 'proyek' ? m.isi.kelompok.flatMap(k => k.daftar) : [])).filter((p): p is Proyek & { situs: string } => !!p.situs), [d]);
  const email = isi.email || d.menus.find(m => m.jenis === 'kontak')?.isi.email || '';
  const wa = nomorWa(isi.whatsapp), j = isi.jenis[jenis];
  const contoh = proyek.find(p => p.nama === j?.contoh);
  const pakai = new Set([...(j?.sketsa ?? []), ...isi.fitur.filter(f => fitur.includes(f.nama)).map(f => f.sketsa)]);

  const rinci = [
    `Jenis: ${j?.nama ?? '-'}`, `Fitur: ${fitur.join(', ') || 'belum ditentukan'}`,
    data.nama && `Nama usaha: ${data.nama}`, data.waktu && `Dibutuhkan: ${data.waktu}`, data.budget && `Budget: ${data.budget}`,
  ].filter(Boolean).join('\n');
  const brief = ['Halo Reynanda, saya mau dibuatkan website.', rinci, data.cerita.trim()].filter(Boolean).join('\n\n');
  const salinBrief = async () => {
    try { await navigator.clipboard.writeText(brief); setSalin('Tersalin'); } catch { setSalin('Gagal menyalin'); }
    setTimeout(() => setSalin('Salin teksnya'), 1800);
  };
  const keSusun = () => (lenis ? lenis.scrollTo(susun.current!, { duration: 1.4 }) : susun.current?.scrollIntoView());

  useGSAP(() => {
    if (diam) return;
    gsap.from('.sk', { y: 120, rotateX: 24, scale: 0.9, transformPerspective: 1400, ease: 'none', scrollTrigger: { trigger: '.susun', start: 'top 95%', end: 'top 15%', scrub: 0.7 } });
    for (const s of gsap.utils.toArray<HTMLElement>('.alur li', ref.current)) gsap.from(s.children, { opacity: 0, y: 50, duration: 1.1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: s, start: 'top 90%' } });
    gsap.from('.jejer a', { opacity: 0, y: 90, duration: 1.2, ease: 'expo.out', stagger: 0.07, clearProps: 'transform', scrollTrigger: { trigger: '.jejer', start: 'top 85%' } });
  }, { scope: ref });

  return (
    <div ref={ref} lang="id" className="jasa">
      <section className="full">
        <h1><span className="lead">{isi.pembuka}</span><span className="sr">{isi.kata_besar}</span><KataKinetik teks={isi.kata_besar} /></h1>
        <Naik className="two" tunda={0.45}>
          <p><Teks>{isi.kalimat}</Teks></p>
          <button type="button" className="go" onClick={keSusun}>{isi.judul_susun}</button>
        </Naik>
      </section>

      <section className="susun" ref={susun}>
        <div className="pilih">
          <h2>{isi.judul_susun}</h2>
          <fieldset><legend>Jenis website</legend>
            <div>{isi.jenis.map((x, i) => <label key={x.nama}><input type="radio" name="jenis" checked={i === jenis} onChange={() => setJenis(i)} /><span>{x.nama}</span></label>)}</div>
          </fieldset>
          <fieldset><legend>Fitur, boleh lebih dari satu</legend>
            <div>{isi.fitur.map(f => <label key={f.nama}><input type="checkbox" checked={fitur.includes(f.nama)} onChange={() => setFitur(fitur.includes(f.nama) ? fitur.filter(x => x !== f.nama) : [...fitur, f.nama])} /><span>{f.nama}</span></label>)}</div>
          </fieldset>
          <div className="isian">
            <label className="penuh">Nama usaha<input value={data.nama} onChange={tulis('nama')} maxLength={60} autoComplete="organization" /></label>
            <label>Kapan dibutuhkan<input value={data.waktu} onChange={tulis('waktu')} maxLength={60} /></label>
            <label>Perkiraan budget<input value={data.budget} onChange={tulis('budget')} maxLength={60} /></label>
            <label className="penuh">Ceritakan kebutuhanmu<textarea rows={4} value={data.cerita} onChange={tulis('cerita')} maxLength={1200} data-lenis-prevent /></label>
          </div>
          <div className="kirim">
            {wa && <a className="go" href={`https://wa.me/${wa}?text=${encodeURIComponent(brief)}`} target="_blank" rel="noreferrer">Kirim lewat WhatsApp</a>}
            {email && <a className={`go${wa ? ' o' : ''}`} href={`mailto:${email}?subject=${encodeURIComponent(`Pembuatan website: ${data.nama || j?.nama || ''}`)}&body=${encodeURIComponent(brief.replace(/\n/g, '\r\n'))}`}>Kirim lewat email</a>}
            <button type="button" className="go o" onClick={salinBrief} aria-live="polite">{salin}</button>
          </div>
          {email && <p className="ket">Tombol email membuka aplikasi email di perangkatmu. Kalau tidak terbuka, salin teksnya lalu kirim ke {email}.</p>}
        </div>
        <div className="lihat">
          <Sketsa nama={data.nama} pakai={pakai} />
          <p className="ket">{contoh ? <>Contoh yang sudah jadi: <a href={berkas(contoh.situs)}>{contoh.nama}</a></> : 'Sketsa kasar susunan halamannya.'}</p>
        </div>
      </section>

      {proyek.length > 0 && (
        <section className="blokj">
          <h2>{isi.judul_contoh}</h2>
          <div className="jejer">{proyek.map(p => <a key={p.nama} href={berkas(p.situs)} style={{ background: p.warna, color: p.warna_teks }}><img src={berkas(p.gambar)} width={1200} height={750} alt="" loading="lazy" /><b>{p.nama}</b></a>)}</div>
        </section>
      )}

      {isi.alur.length > 0 && <section className="blokj alur"><h2>{isi.judul_alur}</h2><ol>{isi.alur.map((a, i) => <li key={a.judul}><span aria-hidden="true">{i + 1}</span><h3>{a.judul}</h3><p><Teks>{a.teks}</Teks></p></li>)}</ol></section>}
      {!!isi.paket?.length && <section className="blokj"><h2>{isi.judul_paket}</h2><div className="paket">{isi.paket.map(p => <article key={p.nama}><h3>{p.nama}</h3><b>{p.harga}</b><ul>{p.isi.map(x => <li key={x}>{x}</li>)}</ul></article>)}</div></section>}
      {!!isi.tanya?.length && <section className="blokj"><h2>{isi.judul_tanya}</h2><div className="tanya">{isi.tanya.map(t => <details key={t.tanya}><summary>{t.tanya}</summary><p><Teks>{t.jawab}</Teks></p></details>)}</div></section>}

      <button type="button" className="next" onClick={keSusun}><span className="big">{isi.judul_susun}<svg aria-hidden="true" viewBox="0 0 60 60" style={{ rotate: '-90deg' }}><path d="M4 30h50M32 8l22 22-22 22" fill="none" stroke="currentColor" strokeWidth="8" /></svg></span></button>
      <Kaki />
    </div>
  );
}
