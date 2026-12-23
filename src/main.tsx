import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import { App } from './App';
import { AKAR, BASENAME, rapikan } from './lib/alamat';
import { PenyediaSitus, susun, type DataSitus } from './lib/situs';
import type { Config } from './tipe';
import './style.css';

const root = createRoot(document.getElementById('root')!);
const gagal = (judul: string, pesan: string) => root.render(<main className="fail"><h1>{judul}</h1><p>{pesan}</p></main>);

/** Tautan lama seperti #skills diarahkan ke halamannya. Alamat awal dicocokkan dengan file yang dibuka. */
function Rute({ data }: { data: DataSitus }) {
  const lama = location.hash.slice(1), file = document.body.dataset.alamat;
  const dasar = new URL(AKAR).pathname, p = decodeURI(location.pathname);
  const url = p.startsWith(dasar) ? rapikan(p.slice(dasar.length)) : null;
  let awal = lama && data.rute.has(lama) ? lama : file !== undefined && file !== '?' ? file : url ?? '';
  if (awal === data.menus[0]?.slug) awal = '';
  const alamat = awal ? `${awal}/` : '';
  let bisa = true;
  if (url !== awal || lama) { try { history.replaceState(null, '', AKAR + alamat); } catch { bisa = false; } }
  return bisa
    ? <BrowserRouter basename={BASENAME}><App /></BrowserRouter>
    : <MemoryRouter initialEntries={[`/${alamat}`]}><App /></MemoryRouter>;
}

async function mulai() {
  if (location.protocol === 'file:') return gagal('Buka lewat hosting', 'Situs ini membaca config.json, dan browser melarangnya kalau file dibuka langsung dari komputer.');
  let teks: string;
  try {
    const r = await fetch(`${AKAR}config.json`, { cache: 'no-cache' });
    if (!r.ok) throw new Error(String(r.status));
    teks = await r.text();
  } catch { return gagal('config.json tidak ditemukan', 'Pastikan file config.json ada di folder utama situs.'); }
  let cfg: Config;
  try { cfg = JSON.parse(teks.replace(/^\uFEFF/, '')) as Config; }
  catch (e) { return gagal('Ada salah tulis di config.json', `Biasanya koma atau tanda kutip yang kurang. Pesan dari browser: ${(e as Error).message}`); }
  const ikon = await fetch(`${AKAR}icons.json`).then(r => r.json() as Promise<Record<string, string>>).catch(() => ({}));
  const font = Promise.all([document.fonts.load('800 100px Archivo'), document.fonts.load('700 20px "Geist Mono"')]);
  await Promise.race([font, new Promise(r => setTimeout(r, 2500))]);
  const data = susun(cfg, ikon);
  root.render(<StrictMode><PenyediaSitus data={data}><Rute data={data} /></PenyediaSitus></StrictMode>);
}
void mulai();
