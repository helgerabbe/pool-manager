import React from 'react';
import { schriftKlasse } from '@/lib/folienStil';
import { schriftGroesse } from '@/lib/folienText';

/** Stil eines Textelements (Überschrift/Text): Größe, fett, Ausrichtung, Farbe. Auch fürs Tippen auf der Folie. */
export function textStil(el) {
  const ue = el.typ === 'ueberschrift';
  return {
    color: el.farbe, fontSize: schriftGroesse(el), fontWeight: (el.fett ?? ue) ? 700 : 400,
    textAlign: el.ausrichtung || 'left', lineHeight: ue ? 1.15 : 1.35,
  };
}

/** Darstellung von Überschrift und Text (Folienfenster, Vorschau, Live); Aufzählung zeilenweise mit Punkt. */
export default function TextInhalt({ el }) {
  const stil = textStil(el);
  const klasse = schriftKlasse(el.schrift);
  if (el.liste) {
    const zeilen = String(el.inhalt || '').split('\n').filter((z) => z.trim());
    return (
      <ul className={`w-full space-y-[0.25em] ${klasse}`} style={stil}>
        {zeilen.map((z, i) => <li key={i} className="flex gap-[0.45em]"><span aria-hidden>•</span><span className="min-w-0 flex-1">{z}</span></li>)}
      </ul>
    );
  }
  return <p className={`w-full whitespace-pre-wrap break-words ${klasse}`} style={stil}>{el.inhalt}</p>;
}
