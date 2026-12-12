import React from 'react';
import { Eye, Presentation } from 'lucide-react';
import { CI_SYMBOL_STIL } from '@/lib/folienCI';
import { Feld, GriffKontext } from '../griffe/Griffe';

const gross = { background: CI_SYMBOL_STIL.hg, color: CI_SYMBOL_STIL.farbe };

/** Aufgabenerklärung: Tafel zeigt die Aufgabe, das Tablet holt den Blick nach vorne.
 *  aufgabe: Text der Folie (befuellbareStandardfolien.js); ohne ihn der Platzhalter. */
// f = echte Folie: Aufgabe als Griff (Etappe 7).
export default function AufgabenerklaerungBild({ ansicht, aufgabe = '', f }) {
  const k = React.useContext(GriffKontext);
  if (ansicht === 'lehrer') return (
    <div className={`flex min-h-[6rem] w-full items-center justify-center rounded-xl border-2 bg-white/70 px-3 py-2 ${aufgabe ? 'border-[#7FA6D6]' : 'border-dashed border-[#7FA6D6]'}`}>
      {f && (aufgabe || k)
        ? <Feld f={f} name="inhalt" label="Aufgabe" platzhalter="Hier steht die Aufgabe" className={`whitespace-pre-line text-center font-bold text-[#121721] ${aufgabe.length <= 50 ? 'text-sm' : 'text-[10px] leading-snug'}`} />
        : aufgabe
        ? <p className={`whitespace-pre-line text-center font-bold text-[#121721] ${aufgabe.length <= 50 ? 'text-sm' : 'text-[10px] leading-snug'}`}>{aufgabe}</p>
        : <p className="text-sm font-bold text-[#7FA6D6]">Hier steht die Aufgabe</p>}
    </div>
  );
  return (
    <div className="flex flex-col items-center gap-2 text-center text-xs">
      <div className="flex gap-2">
        <span className="flex h-12 w-12 items-center justify-center rounded-full" style={gross}><Presentation className="h-6 w-6" /></span>
        <span className="flex h-12 w-12 items-center justify-center rounded-full" style={gross}><Eye className="h-6 w-6" /></span>
      </div>
      <p>Deine Lehrkraft erklärt dir gerade die Aufgabe.<br />Bitte schau nach vorne.</p>
    </div>
  );
}