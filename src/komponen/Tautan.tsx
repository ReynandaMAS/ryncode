import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { berkas, luar, rapikan } from '../lib/alamat';
import { keAtas } from '../lib/gerak';
import { useSitus } from '../lib/situs';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { ke: string };

/** Halaman situs ini dibuka tanpa memuat ulang. Alamat lain menjadi tautan biasa. */
export function Tautan({ ke, onClick, ...sisa }: Props) {
  const { rute, menus } = useSitus();
  const { pathname } = useLocation();
  const p = rapikan(ke), kunci = p === menus[0]?.slug ? '' : p;
  if (luar(ke) || !rute.has(kunci)) return <a href={berkas(ke)} onClick={onClick} {...sisa} />;
  const klik = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (rapikan(pathname) === kunci && !e.metaKey && !e.ctrlKey) { e.preventDefault(); keAtas(true); }
  };
  return <Link to={kunci ? `/${kunci}/` : '/'} onClick={klik} {...sisa} />;
}
