import React from 'react';
import { Flag, Network, Repeat2 } from 'lucide-react';
import { CI_EINGABE, CI_GRUPPEN, CI_SYMBOL_STIL } from '@/lib/folienCI';

const SYMBOLE = { gruppe: Network, station: Flag, runde: Repeat2 };

export default function KontextKennung({ art, label, gruppe }) {
  const Icon = SYMBOLE[art];
  const ton = art === 'gruppe' ? CI_GRUPPEN.find(({ kennung }) => kennung === gruppe) : null;
  return <span className="inline-flex w-fit max-w-full items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold" style={{ background: ton?.hg ?? CI_EINGABE.feld.hg, color: ton?.text ?? CI_SYMBOL_STIL.farbe, borderColor: CI_EINGABE.feld.rand }}>
    {Icon && <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}{label}
  </span>;
}