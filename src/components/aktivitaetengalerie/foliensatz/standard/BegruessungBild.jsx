import React, { useState } from 'react';
import { UserX } from 'lucide-react';
import StoppHinweis from './StoppHinweis';
import { Feld, Funktionsfeld } from '../griffe/Griffe';
import { useKanal } from '../live/Kanal';

const FEHLEN = ['Jonas K.', 'Ella M.', 'Noah S.', 'Ben T.', 'Lina W.', 'Can Y.'];

/** Begrüßungsfolie; Lehreransicht mit Anmeldezähler und optionaler Liste „Wer fehlt noch?“.
 *  folie = echte Folie einer Stunde: eigene Texte als Griffe (Etappe 7); ohne folie die Beispielansicht der Galerie. */
export default function BegruessungBild({ ansicht, folie, fach }) {
  const [offen, setOffen] = useState(false);
  const kanal = useKanal();
  if (folie) return (
    <div className="text-center">
      <Feld f={folie} name="kennung" vorgabe={fach || ''} label="Kennzeichen (Fach)" platzhalter="Fach" className="mb-1 inline-block rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#3E5C8A]" />
      <Feld f={folie} name="titel" vorgabe="Guten Morgen!" label="Begrüßung" platzhalter="Guten Morgen!" className="text-2xl font-bold" />
      <Feld f={folie} name="untertitel" label="Untertitel" platzhalter="Heute: Thema der Stunde" className="text-xs text-[#6A7181]" />
      {ansicht !== 'lehrer' && <Funktionsfeld f={folie} name="warten" label="Warten auf Freigabe"><StoppHinweis text="Gleich geht es los. Deine Lehrkraft gibt frei." /></Funktionsfeld>}
      {ansicht === 'lehrer' && (
        <Funktionsfeld f={folie} name="anmeldung" label="Anmeldungen">
          {kanal ? (
            <p className="mt-2 text-[10px]">{kanal.teilnehmer.length} angemeldet: {kanal.teilnehmer.join(', ')}</p>
          ) : (
            <div className="mt-2 space-y-1 text-[10px]">
              <span>18 von 24 angemeldet · </span>
              <button onClick={() => setOffen(!offen)} className="inline-flex items-center gap-1 rounded-full border border-[#D6DCE5] bg-white px-2 py-0.5"><UserX className="h-3 w-3" />{offen ? 'Ausblenden' : 'Wer fehlt noch?'}</button>
              {offen && <div className="flex flex-wrap justify-center gap-1">{FEHLEN.map((n) => <span key={n} className="rounded-full bg-[#EEF0F3] px-2 py-0.5 text-[#6A7181]">{n}</span>)}</div>}
            </div>
          )}
        </Funktionsfeld>
      )}
    </div>
  );
  return (
    <div className="text-center">
      <p className="mb-1 inline-block rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#3E5C8A]">Erdkunde</p>
      <p className="text-2xl font-bold">Guten Morgen!</p>
      <p className="text-xs text-[#6A7181]">Heute: Warum ziehen Menschen in die Städte?</p>
      {ansicht !== 'lehrer' && <StoppHinweis text="Gleich geht es los. Deine Lehrkraft gibt frei." />}
      {ansicht === 'lehrer' && (
        <div className="mt-2 space-y-1 text-[10px]">
          <span>18 von 24 angemeldet · </span>
          <button onClick={() => setOffen(!offen)} className="inline-flex items-center gap-1 rounded-full border border-[#D6DCE5] bg-white px-2 py-0.5"><UserX className="h-3 w-3" />{offen ? 'Ausblenden' : 'Wer fehlt noch?'}</button>
          {offen && <div className="flex flex-wrap justify-center gap-1">{FEHLEN.map((n) => <span key={n} className="rounded-full bg-[#EEF0F3] px-2 py-0.5 text-[#6A7181]">{n}</span>)}</div>}
        </div>
      )}
    </div>
  );
}