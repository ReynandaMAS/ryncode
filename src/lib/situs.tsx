import { createContext, useContext, type ReactNode } from 'react';
import type { Config, Menu, Situs, Tulisan } from '../tipe';

export interface Rute { menu: Menu; tulisan?: Tulisan }
export interface DataSitus {
  situs: Situs;
  /** Yang tampil di navigasi. Halaman dengan di_menu: false hanya ada di `rute`. */
  menus: Menu[];
  /** 'skills' atau 'blogs/apotek-pos'. Halaman depan memakai kunci ''. */
  rute: Map<string, Rute>;
  ikon: Record<string, string>;
}

export function susun(cfg: Config, ikon: Record<string, string>): DataSitus {
  const semua = cfg.menu.filter(m => m.tampil !== false), menus = semua.filter(m => m.di_menu !== false);
  const rute = new Map<string, Rute>();
  semua.forEach(menu => {
    if (menu === menus[0]) rute.set('', { menu });
    rute.set(menu.slug, { menu });
    if (menu.jenis === 'blog') for (const tulisan of menu.isi.daftar) rute.set(`${menu.slug}/${tulisan.slug}`, { menu, tulisan });
  });
  return { situs: cfg.situs, menus, rute, ikon };
}

const Konteks = createContext<DataSitus | null>(null);
export const PenyediaSitus = ({ data, children }: { data: DataSitus; children: ReactNode }) => <Konteks value={data}>{children}</Konteks>;

export function useSitus(): DataSitus {
  const d = useContext(Konteks);
  if (!d) throw new Error('useSitus dipakai di luar PenyediaSitus');
  return d;
}
/** Alamat sebuah menu untuk <Link>. Menu pertama adalah halaman depan. */
export const keMenu = (d: DataSitus, m: Menu) => (d.menus[0] === m ? '/' : `/${m.slug}/`);
