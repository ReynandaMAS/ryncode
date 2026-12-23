/** Folder tempat situs dipasang, selalu diakhiri garis miring. */
export const AKAR = import.meta.env.DEV ? `${location.origin}/` : new URL(/* @vite-ignore */ '..', import.meta.url).href;
export const BASENAME = new URL(AKAR).pathname.replace(/\/$/, '') || '/';

export const luar = (u: string) => /^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(u);

/** Mengubah alamat di config.json menjadi alamat lengkap. */
export function berkas(u: string | undefined): string {
  const s = u ?? '';
  if (/^\s*(javascript|data|vbscript):/i.test(s)) return '#';
  return luar(s) ? s : AKAR + s.replace(/^\/+/, '');
}
export const rapikan = (p: string) => p.replace(/(index|halaman)\.html$/, '').replace(/^\/+|\/+$/g, '');
