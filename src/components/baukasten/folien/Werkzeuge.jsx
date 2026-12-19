import React from 'react';
import { Heading, Type, List, Image, Square, Circle, Triangle, Minus, MoveRight, ArrowBigRight, Sigma, Shapes, Video, Link, PenLine } from 'lucide-react';
import { VORGABEN } from '@/lib/folienStil';
import { FOLIEN_ELEMENT } from '@/lib/folienElemente';

const text = (daten) => ({ farbe: '#1a1a1a', schrift: 'standard', ausrichtung: 'left', ...daten });
const aus = (typ, extra = {}) => () => ({ typ, ...VORGABEN[typ], b: FOLIEN_ELEMENT[typ]?.b || 200, h: FOLIEN_ELEMENT[typ]?.h || 120, ...extra });

// Werkzeuge nach der 80-Prozent-Regel (Konzept „Folien“). Die nur gezeichneten Funktionselemente des alten
// Designers (Wortwolke, Abstimmung, Eingabefelder …) gibt es hier nicht: Funktionen kommen über Vorlagen und Übungen.
export const WERKZEUG_GRUPPEN = [
  { titel: 'Text', werkzeuge: [
    { k: 'ueberschrift', label: 'Überschrift', icon: Heading, neu: () => ({ typ: 'ueberschrift', ...text({ inhalt: 'Überschrift', groesse: 52, format: 'L', fett: true }), b: 720, h: 64 }) },
    { k: 'text', label: 'Text', icon: Type, neu: () => ({ typ: 'text', ...text({ inhalt: 'Text', groesse: 24, format: 'S' }), b: 560, h: 34 }) },
    { k: 'liste', label: 'Aufzählung', icon: List, neu: () => ({ typ: 'text', ...text({ inhalt: 'Erster Punkt\nZweiter Punkt\nDritter Punkt', groesse: 24, format: 'S', liste: true }), b: 560, h: 110 }) },
  ] },
  { titel: 'Bild und Medien', werkzeuge: [
    { k: 'bild', label: 'Bild', icon: Image, neu: () => ({ typ: 'bild', b: 400, h: 300 }) },
    { k: 'video', label: 'Video', icon: Video, neu: aus('video', { b: 560, h: 315 }) },
    { k: 'link', label: 'Link', icon: Link, neu: aus('link') },
  ] },
  { titel: 'Formen', werkzeuge: [
    { k: 'rechteck', label: 'Rechteck', icon: Square, neu: aus('rechteck') },
    { k: 'ellipse', label: 'Ellipse', icon: Circle, neu: aus('ellipse') },
    { k: 'dreieck', label: 'Dreieck', icon: Triangle, neu: aus('dreieck') },
    { k: 'linie', label: 'Linie', icon: Minus, neu: aus('linie') },
    { k: 'pfeil_duenn', label: 'Pfeil', icon: MoveRight, neu: aus('pfeil_duenn') },
    { k: 'pfeil_breit', label: 'Blockpfeil', icon: ArrowBigRight, neu: aus('pfeil_breit') },
  ] },
  { titel: 'Schülergerät', werkzeuge: [
    { k: 'schreibflaeche', label: 'Freie Schreibfläche', icon: PenLine, neu: aus('schreibflaeche') },
  ] },
  { titel: 'Mehr', werkzeuge: [
    { k: 'formel', label: 'Formel', icon: Sigma, neu: aus('formel', { groesse: 36 }) },
    { k: 'symbol', label: 'Symbol', icon: Shapes, neu: aus('symbol') },
  ] },
];
export const WERKZEUG = Object.fromEntries(WERKZEUG_GRUPPEN.flatMap((g) => g.werkzeuge.map((w) => [w.k, w])));

/** Linke Leiste des Folienfensters: Klick legt das Element in die Mitte, Ziehen an die gewünschte Stelle. */
export default function Werkzeugleiste({ onNeu, schreibflaecheAktiv }) {
  return (
    <nav className="w-24 shrink-0 space-y-3 overflow-y-auto border-r bg-card p-2">
      {WERKZEUG_GRUPPEN.map((g) => (
        <div key={g.titel} className="space-y-1">
          <p className="px-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{g.titel}</p>
          {g.werkzeuge.map(({ k, label, icon: I }) => {
            const gesperrt = k === 'schreibflaeche' && !schreibflaecheAktiv;
            return <button key={k} onClick={() => onNeu(k)} disabled={gesperrt} title={gesperrt ? 'Schülergerät mit eigener Folie wählen' : undefined} draggable={!gesperrt} onDragStart={(e) => e.dataTransfer.setData('folienwerkzeug', k)}
              className="flex w-full flex-col items-center gap-0.5 rounded-lg p-1.5 text-[11px] text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-40">
              <I className="h-5 w-5" />{label}
            </button>;
          })}
        </div>
      ))}
    </nav>
  );
}