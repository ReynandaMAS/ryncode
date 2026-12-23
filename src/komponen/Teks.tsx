import type { ReactNode } from 'react';
import { Tautan } from './Tautan';

const POLA = /(`[^`]+`|\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/;

/** Tanda di dalam teks: `kode`, *miring*, **tebal**, [tautan](alamat). */
export function Teks({ children }: { children: string }): ReactNode {
  return children.split(POLA).map((s, i) => {
    if (i % 2 === 0) return s;
    if (s.startsWith('`')) return <code key={i}>{s.slice(1, -1)}</code>;
    if (s.startsWith('**')) return <b key={i}>{s.slice(2, -2)}</b>;
    if (s.startsWith('*')) return <i key={i}>{s.slice(1, -1)}</i>;
    const [, label = '', url = ''] = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(s) ?? [];
    return <Tautan key={i} ke={url}>{label}</Tautan>;
  });
}
