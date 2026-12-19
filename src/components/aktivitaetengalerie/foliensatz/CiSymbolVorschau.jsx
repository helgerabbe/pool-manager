import React from 'react';
import { BookOpen, PenLine, MessageCircle, Ear, Eye, Brain, Hand, Pencil, Calculator, Search, FlaskConical, Tablet, Notebook, Handshake, ArrowLeftRight, CheckCheck, Megaphone, ThumbsUp, ClipboardList, Send, Package, Footprints, Hourglass, Vote, MessagesSquare } from 'lucide-react';
import { CI_GRUND, CI_SYMBOL_STIL, CI_TAETIGKEIT, CI_ORGANISATION } from '@/lib/folienCI';
import SozialSymbol from './vorlagen/SozialSymbol';

const ICONS = { BookOpen, PenLine, MessageCircle, Ear, Eye, Brain, Hand, Pencil, Calculator, Search, FlaskConical, Tablet, Notebook, Handshake, ArrowLeftRight, CheckCheck, Megaphone, ThumbsUp, ClipboardList, Send, Package, Footprints, Hourglass, Vote, MessagesSquare };

function Gruppe({ titel, eintraege }) {
  const s = CI_SYMBOL_STIL;
  return (
    <div>
      <p className="mb-2 text-xs font-semibold text-muted-foreground">{titel}</p>
      <div className="flex flex-wrap gap-4">
        {Object.entries(eintraege).map(([k, e]) => {
          const Icon = ICONS[e.symbol];
          return (
            <div key={k} className={`flex flex-col items-center gap-1 text-center text-xs ${k === 'recherche' || k === 'experiment' ? 'w-28' : 'w-20'}`}>
              <span className="flex items-center justify-center rounded-full" style={{ background: s.hg, color: s.farbe, width: s.groesse, height: s.groesse }}><Icon className="h-5 w-5" /></span>
              {e.name}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Vorschau Teil 6: Symbole für Sozialform und Tätigkeit. */
export default function CiSymbolVorschau() {
  return (
    <div className="space-y-4 rounded-xl p-4 ring-1 ring-border" style={{ background: CI_GRUND.hintergrund }}>
      <div>
        <p className="mb-2 text-xs font-semibold text-muted-foreground">Sozialformen und Unterrichtssituationen</p>
        <div className="flex flex-wrap gap-x-6 gap-y-4">
          {['EA', 'PA', 'GA', 'praesentation', 'PL', 'klasse', 'lehrervortrag'].map((form) => <SozialSymbol key={form} form={form} mitName />)}
        </div>
      </div>
      <Gruppe titel="Tätigkeit (neben dem Arbeitsauftrag)" eintraege={CI_TAETIGKEIT} />
      <Gruppe titel="Organisation (Ablauf, Wechsel, Kontrolle)" eintraege={CI_ORGANISATION} />
      <p className="text-xs text-muted-foreground">Höchstens ein Sozialform- und zwei Tätigkeitssymbole je Folie.</p>
    </div>
  );
}