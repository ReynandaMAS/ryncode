import { useState } from 'react';
import type { Blok, Tulisan } from '../tipe';
import { berkas } from '../lib/alamat';
import { Tautan } from './Tautan';
import { Teks } from './Teks';

export const larik = <T,>(v: T | T[] | undefined | null): T[] => (Array.isArray(v) ? v : v ? [v] : []);
const adaIsi = (b: Blok) => typeof b === 'string' || !('pertanyaan' in b) || larik(b.jawaban).length > 0;
const judul = (b: Blok | undefined): b is { judul: string } => typeof b === 'object' && 'judul' in b;

/** Pertanyaan tanpa jawaban tidak tampil, begitu juga judul yang tidak punya isi di bawahnya. */
export function yangTampil(blok: Blok[]): Blok[] {
  const ada = blok.filter(adaIsi);
  return ada.filter((b, i) => !judul(b) || (i + 1 < ada.length && !judul(ada[i + 1])));
}

export function menitBaca(t: Tulisan) {
  const kata = yangTampil(t.isi).map(b => (typeof b === 'string' ? b : Object.entries(b).filter(([k]) => k !== 'pertanyaan').map(([, v]) => larik<string>(v).join(' ')).join(' '))).join(' ').trim();
  return Math.max(1, Math.round(kata.split(/\s+/).length / 200));
}

function Kode({ isi }: { isi: string }) {
  const [label, setLabel] = useState('Salin');
  const salin = async () => {
    try { await navigator.clipboard.writeText(isi); setLabel('Tersalin'); } catch { setLabel('Gagal menyalin'); }
    setTimeout(() => setLabel('Salin'), 1800);
  };
  return <div className="code"><button type="button" onClick={salin}>{label}</button><pre tabIndex={0}><code>{isi}</code></pre></div>;
}

function Satu({ b }: { b: Blok }) {
  const paragraf = (v: string | string[] | undefined) => larik(v).map((t, i) => <p key={i}><Teks>{t}</Teks></p>);
  if (typeof b === 'string') return <>{paragraf(b)}</>;
  if ('pertanyaan' in b) return <>{paragraf(b.jawaban)}</>;
  if ('judul' in b) return <h2><Teks>{b.judul}</Teks></h2>;
  if ('teks' in b) return <>{paragraf(b.teks)}</>;
  if ('kode' in b) return <Kode isi={larik(b.kode).join('\n')} />;
  if ('langkah' in b) return <ol>{b.langkah.map((t, i) => <li key={i}><Teks>{t}</Teks></li>)}</ol>;
  if ('poin' in b) return <ul>{b.poin.map((t, i) => <li key={i}><Teks>{t}</Teks></li>)}</ul>;
  if ('gambar' in b) return <figure><img src={berkas(b.gambar)} alt={b.keterangan ?? ''} />{b.keterangan && <figcaption><Teks>{b.keterangan}</Teks></figcaption>}</figure>;
  if ('tombol' in b) return <p><Tautan className="go" ke={b.url}>{b.tombol}</Tautan></p>;
  return null;
}

export const DaftarBlok = ({ blok }: { blok: Blok[] }) => <>{yangTampil(blok).map((b, i) => <Satu key={i} b={b} />)}</>;
