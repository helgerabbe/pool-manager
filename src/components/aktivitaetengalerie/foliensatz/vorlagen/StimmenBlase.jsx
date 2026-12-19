import React from 'react';
import { UserRound } from 'lucide-react';
import { CI_EINGABE, CI_INTERAKTIV, CI_TEXTFELD } from '@/lib/folienCI';

export default function StimmenBlase({ figur, aussage }) {
  return <div className="flex min-w-0 flex-col gap-2">
    <span className="flex items-center gap-1.5 text-sm font-semibold"><UserRound className="h-4 w-4" aria-hidden="true" />{figur}</span>
    <p className="relative flex-1 whitespace-pre-line break-words border p-3 text-sm leading-relaxed" style={{ background: CI_INTERAKTIV.karte.hg, borderColor: CI_INTERAKTIV.karte.rand, borderRadius: CI_TEXTFELD.ecke, color: CI_EINGABE.feld.text }}>
      <span aria-hidden="true" className="absolute -top-1.5 left-5 h-2.5 w-2.5 rotate-45 border-l border-t" style={{ background: CI_INTERAKTIV.karte.hg, borderColor: CI_INTERAKTIV.karte.rand }} />{aussage}
    </p>
  </div>;
}