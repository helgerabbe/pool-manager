import React from 'react';
import { Feld, Funktionsfeld } from '../griffe/Griffe';

/** Standardfolie Platzhalter: Unterricht (für Methoden, die den Unterricht einrahmen). */
export default function EinschubBild({ ansicht, folie }) {
  if (ansicht === 'schueler') return <p className="text-xs">Keine eigene Ansicht · hier laufen die Unterrichtsfolien</p>;
  if (folie) return (
    <div className="flex h-24 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#7FA6D6] bg-white/70">
      <Feld f={folie} name="titel" vorgabe="Hier läuft der Unterricht" label="Überschrift" className="text-sm font-bold text-[#7FA6D6]" />
      <Feld f={folie} name="satz" label="Hinweis" platzhalter="Was danach kommt" className="text-[10px] text-[#6A7181]" />
    </div>
  );
  return (
    <div className="flex h-24 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#7FA6D6] bg-white/70">
      <p className="text-sm font-bold text-[#7FA6D6]">Hier läuft der Unterricht</p>
      <p className="text-[10px] text-[#6A7181]">Danach: zweite Positionierung (Vorher-Nachher)</p>
    </div>
  );
}