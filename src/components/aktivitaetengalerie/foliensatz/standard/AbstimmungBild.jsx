import React, { useState } from 'react';
import { Feld, Funktionsfeld } from '../griffe/Griffe';
import { useKanal, neuesteJe } from '../live/Kanal';
const zeilen = (l) => (l || []).map((x) => String(x).trim()).filter(Boolean);

const PUNKTE = [['Hochdeutsch hilft bei Bewerbungen', 9], ['Dialekt gehört zur Herkunft', 5], ['Können zählt mehr als Sprache', 12]];

/** Standardfolie Abstimmung nach der Sammlung: Punkte als Karten, Tafel mit anonymen Balken. */
// folie = echte Folie (Etappe 7): Frage und Antworten als Griffe, Ergebnis leer bis zur Stunde.
export default function AbstimmungBild({ ansicht, folie }) {
  if (folie) return <EchteAbstimmung ansicht={ansicht} f={folie} />;
  return <BeispielAbstimmung ansicht={ansicht} />;
}

function EchteAbstimmung({ ansicht, f }) {
  const kanal = useKanal();
  const [stimmen, setStimmen] = useState({});
  const punkte = zeilen(f.punkte);
  const rest = 3 - Object.values(stimmen).reduce((a, b) => a + b, 0);
  const geben = (p) => { if (rest <= 0) return; const neu = { ...stimmen, [p]: (stimmen[p] || 0) + 1 }; setStimmen(neu); kanal?.senden('stimmen', neu); };
  // Tafel: Summe der neuesten Stimmen jedes Schülers.
  const je = neuesteJe(kanal?.meldungen, 'stimmen');
  const summe = (p) => Object.values(je).reduce((a, s) => a + (s[p] || 0), 0);
  const hoechste = Math.max(1, ...punkte.map(summe));
  return (
    <div className="w-full space-y-1 text-[9px]">
      <Feld f={f} name="frage" vorgabe={f.titel || 'Was ist euch am wichtigsten?'} label="Frage" className="font-bold" />
      <Feld f={f} name="punkte" as="div" liste label="Antworten (eine je Zeile)" render={() => (
        <Funktionsfeld f={f} name="stimmen" label={ansicht === 'schueler' ? 'Abstimmen' : 'Ergebnis (live)'}>
          {!punkte.length && <p className="text-[#9AA1AE]">Antworten rechts eintragen</p>}
          {ansicht === 'schueler' ? (
            <>
              {punkte.length > 0 && <p className="text-[#6A7181]">Verteile deine Stimmen · noch {rest} von 3</p>}
              {punkte.map((p) => (
                <button key={p} onClick={() => geben(p)} className="mb-1 flex w-full items-center justify-between rounded-lg border bg-white px-2 py-1 text-left">
                  {p}<span className="font-bold text-[#3E5C8A]">{'●'.repeat(stimmen[p] || 0)}</span>
                </button>
              ))}
            </>
          ) : punkte.map((p) => (
            <div key={p} className="mb-1">
              <p className="flex justify-between"><span>{p}</span>{kanal && <span className="text-[#6A7181]">{summe(p)}</span>}</p>
              <div className="h-2 rounded bg-[#E4E1DA]"><div className="h-2 rounded bg-[#3E5C8A] transition-all" style={{ width: `${(summe(p) / hoechste) * 100}%` }} /></div>
            </div>
          ))}
        </Funktionsfeld>
      )} />
    </div>
  );
}

function BeispielAbstimmung({ ansicht }) {
  const [stimmen, setStimmen] = useState({});
  const rest = 3 - Object.values(stimmen).reduce((a, b) => a + b, 0);
  if (ansicht === 'schueler') return (
    <div className="w-full space-y-1 text-[9px]">
      <p className="text-[#6A7181]">Verteile deine Stimmen · noch {rest} von 3</p>
      {PUNKTE.map(([p]) => (
        <button key={p} onClick={() => rest > 0 && setStimmen({ ...stimmen, [p]: (stimmen[p] || 0) + 1 })} className="flex w-full items-center justify-between rounded-lg border bg-white px-2 py-1 text-left">
          {p}<span className="font-bold text-[#3E5C8A]">{'●'.repeat(stimmen[p] || 0)}</span>
        </button>
      ))}
    </div>
  );
  const sortiert = [...PUNKTE].sort((a, b) => b[1] - a[1]);
  return (
    <div className="w-full space-y-1 text-[9px]">
      <p className="font-bold">Was ist euch am wichtigsten?</p>
      {sortiert.map(([p, n], i) => (
        <div key={p}>
          <p>{p}</p>
          <div className="h-2 rounded bg-[#E4E1DA]"><div className="h-2 rounded" style={{ width: `${n * 7}%`, background: i === 0 ? '#3E5C8A' : '#B9D2EE' }} /></div>
        </div>
      ))}
      <p className="text-right text-[#6A7181]">anonym · aufgedeckt durch die Lehrkraft</p>
    </div>
  );
}