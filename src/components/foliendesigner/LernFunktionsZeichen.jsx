import React from 'react';
import { CircleHelp, Lightbulb, Repeat2, MoveUpRight, Bookmark, ClipboardCheck, Pencil, MessageSquare, RotateCcw } from 'lucide-react';
import { LERN_FUNKTIONSKATALOG } from '@/lib/lernFunktionen';
import { CI_SYMBOL_STIL } from '@/lib/folienCI';

const SYMBOLE = { frage: CircleHelp, erarbeiten: Lightbulb, ueben: Repeat2, transfer: MoveUpRight,
  sichern: Bookmark, diagnose: ClipboardCheck, gestalten: Pencil, rueckmeldung: MessageSquare, reflexion: RotateCcw };

export default function LernFunktionsZeichen({ funktion, kompakt = false }) {
  const Icon = Object.hasOwn(SYMBOLE, funktion) ? SYMBOLE[funktion] : null;
  if (!Icon) return null;
  const [, label] = LERN_FUNKTIONSKATALOG.find(([id]) => id === funktion);
  return <span className={`inline-flex w-fit shrink-0 items-center whitespace-nowrap rounded-full py-1 font-semibold leading-tight ${kompakt ? 'gap-1.5 bg-muted/50 px-2.5 text-sm text-muted-foreground' : 'gap-2 px-3 text-lg'}`} style={kompakt ? undefined : { background: CI_SYMBOL_STIL.hg, color: CI_SYMBOL_STIL.farbe }}>
    <Icon aria-hidden="true" className={kompakt ? 'h-4 w-4 shrink-0' : 'h-5 w-5 shrink-0'} />{label}
  </span>;
}