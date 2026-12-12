import React from 'react';
import { Feld, Funktionsfeld, BildGriff, GriffKontext } from '../griffe/Griffe';

/** Standardfolie „Irritieren und neugierig machen“: nur der Impuls, optional verblassendes Foto. */
// folie = echte Folie: Impuls als Griff (inhalt, sonst Satz oder Titel), optional verblassendes Foto (Etappe 7).
export default function IrritierenBild({ ansicht, folie }) {
  if (folie) return (
    <div className="relative flex h-28 w-full items-center justify-center">
      <BildGriff f={folie} label="Foto (verblassend)" className="pointer-events-none absolute bottom-0 right-0 h-full w-1/2 object-cover opacity-40" />
      <Feld f={folie} name="inhalt" vorgabe={folie.satz || folie.titel || ''} label="Impuls (These, Frage oder Widerspruch)" platzhalter="Eine These, Frage oder ein Widerspruch" className="relative max-w-[80%] text-center text-lg font-bold leading-snug" />
    </div>
  );
  return (
    <div className="relative flex h-28 w-full items-center justify-center">
      <p className="relative max-w-[80%] text-center text-lg font-bold leading-snug">Wer nicht perfekt Hochdeutsch spricht, hat keine Chance auf Erfolg.</p>
    </div>
  );
}