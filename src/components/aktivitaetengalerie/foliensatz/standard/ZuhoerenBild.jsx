import React from 'react';
import { Ear, VolumeX } from 'lucide-react';
import { CI_SYMBOL_STIL } from '@/lib/folienCI';
import StoppHinweis from './StoppHinweis';
import { Feld, Funktionsfeld, BildGriff, GriffKontext } from '../griffe/Griffe';

const gross = { background: CI_SYMBOL_STIL.hg, color: CI_SYMBOL_STIL.farbe };

/** Zuhör-Folie: Ohr + Stille-Zeichen, optional ein Notizfeld für Fragen und Stichworte. */
// folie = echte Folie (Etappe 7): Tafel mit Überschrift und Inhalt als Griffe; Schülergerät als Funktionsfeld.
export default function ZuhoerenBild({ ansicht, folie }) {
  if (folie && ansicht === 'lehrer') return (
    <div className="w-full space-y-1 text-left">
      <Feld f={folie} name="titel" label="Überschrift" platzhalter="Worum es jetzt geht" className="text-base font-bold" />
      <Feld f={folie} name="inhalt" label="Inhalt an der Tafel" platzhalter="Stichworte, die du beim Erklären zeigst" className="whitespace-pre-line text-xs" />
    </div>
  );
  if (folie) return <Funktionsfeld f={folie} name="zuhoeren" label="Bitte zuhören"><ZuhoerenGeraet /></Funktionsfeld>;
  if (ansicht === 'lehrer') return <p className="text-xs">(Inhalt der Lehrkraft an der Tafel)</p>;
  return <ZuhoerenGeraet />;
}

function ZuhoerenGeraet() {
  return (
    <div className="flex flex-col items-center gap-2 text-center text-xs">
      <div className="flex gap-2">
        <span className="flex h-12 w-12 items-center justify-center rounded-full" style={gross}><Ear className="h-6 w-6" /></span>
        <span className="flex h-12 w-12 items-center justify-center rounded-full" style={gross}><VolumeX className="h-6 w-6" /></span>
      </div>
      <p>Deine Lehrkraft erklärt dir jetzt etwas.<br />Sei leise, hör zu und stör die anderen nicht.</p>
      <StoppHinweis />
    </div>
  );
}