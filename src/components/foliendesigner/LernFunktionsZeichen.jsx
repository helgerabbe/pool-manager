import React from 'react';
import { CircleHelp, Lightbulb, Repeat2, MoveUpRight, Bookmark, ClipboardCheck, Pencil, MessageSquare, RotateCcw } from 'lucide-react';
import { LERN_FUNKTIONSKATALOG } from '@/lib/lernFunktionen';

const SYMBOLE = { frage: CircleHelp, erarbeiten: Lightbulb, ueben: Repeat2, transfer: MoveUpRight,
  sichern: Bookmark, diagnose: ClipboardCheck, gestalten: Pencil, rueckmeldung: MessageSquare, reflexion: RotateCcw };

export default function LernFunktionsZeichen({ funktion }) {
  const Icon = Object.hasOwn(SYMBOLE, funktion) ? SYMBOLE[funktion] : null;
  if (!Icon) return null;
  const [, label] = LERN_FUNKTIONSKATALOG.find(([id]) => id === funktion);
  return <span className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-primary/25 bg-card px-3 py-1 text-lg font-semibold leading-tight text-primary">
    <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />{label}
  </span>;
}