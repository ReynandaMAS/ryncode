// Setelah build: membuat satu file HTML untuk tiap menu dan tulisan, supaya
// alamat seperti /skills bisa dibuka langsung tanpa pengaturan server.
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const html = await readFile(new URL('index.html', dist), 'utf8');
const { situs, menu } = JSON.parse(await readFile(new URL('config.json', dist), 'utf8'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const isi = (akar, alamat, judul, deskripsi) => html
  .replaceAll('"./', `"${akar}`)
  .replace(/<title>.*?<\/title>/, () => `<title>${esc(judul)}</title>`)
  .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + esc(deskripsi))
  .replace(/<meta name="claude:search"[^>]*>\n?/, '')
  .replace('<body>', `<body data-alamat="${alamat}">`);

async function buat(alamat, judul, deskripsi) {
  await mkdir(new URL(`${alamat}/`, dist), { recursive: true });
  const akar = '../'.repeat(alamat.split('/').length);
  await writeFile(new URL(`${alamat}/index.html`, dist), isi(akar, alamat, `${judul}, ${situs.nama}`, deskripsi));
}

const tampil = menu.filter(m => m.tampil !== false);
for (const m of tampil.slice(1)) {
  await buat(m.slug, m.label, m.deskripsi ?? situs.deskripsi);
  if (m.jenis === 'blog') for (const t of m.isi.daftar) await buat(`${m.slug}/${t.slug}`, t.judul, t.ringkasan);
}
await writeFile(new URL('index.html', dist), html.replace('<body>', '<body data-alamat="">'));
// dipakai aturan .htaccess untuk menu dan tulisan yang ditambahkan setelah build
await writeFile(new URL('halaman.html', dist), isi('/', '?', situs.nama, situs.deskripsi));
await copyFile(new URL('../PANDUAN.md', import.meta.url), new URL('PANDUAN.md', dist));
console.log('Halaman dibuat.');
