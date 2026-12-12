import React from 'react';
import { User, Users, Network } from 'lucide-react';
import { CI_SYMBOL_STIL, CI_TIMER } from '@/lib/folienCI';
import { useLautstaerke } from '../standard/LautstaerkeLeiste';
import Laermampel from '../standard/Laermampel';
import AktionsLeiste from './AktionsLeiste';
import AktionsHinweis from './AktionsHinweis';
import { aufgabeGroesse } from '@/lib/befuellbareStandardfolien';
import { Feld } from '../griffe/Griffe';

const SOZIAL = [['EA', User, 'Einzelarbeit'], ['PA', Users, 'Partnerarbeit'], ['GA', Network, 'Gruppenarbeit']];

/** Analoge Funktionstafel „Arbeitsphase läuft“: Schüler haben keine Geräte, also steht die Aufgabe groß an der Tafel.
 *  Alles Steuernde liegt in der Kopfleiste: Sozialform, Lautstärke, Lärmampel, Aktionen, kleiner Timer. */
function Inhalt({ f, sozialform, setSozialform, aufgabe, minuten, zusatz, nachbar }) {
  const laut = useLautstaerke(sozialform);
  const [zeit, setZeit] = React.useState((Number(minuten) || 8) * 60);
  const [hinweis, setHinweis] = React.useState(null);
  const t = zeit <= 60 ? CI_TIMER.bald : CI_TIMER.normal;
  const aktion = (k) => {
    if (k === 'zeit_plus') setZeit((z) => z + 120);
    if (k === 'endspurt') setZeit(60);
    if (k === 'herschauen' || k === 'zwischenstopp') setHinweis(k);
  };
  return (
    <div className="relative flex h-full w-full flex-col gap-3 overflow-hidden p-4 text-xs">
      <div className="flex items-center gap-2 pr-[12%]">
        {SOZIAL.map(([k, Icon, name]) => (
          <button key={k} type="button" title={name} onClick={() => setSozialform(k)}
            className={`flex h-10 w-10 items-center justify-center rounded-full ${sozialform === k ? '' : 'opacity-30'}`}
            style={{ background: CI_SYMBOL_STIL.hg, color: CI_SYMBOL_STIL.farbe }}><Icon className="h-6 w-6" /></button>
        ))}
        {laut.symbol}
        <div className="w-40"><Laermampel /></div>
        <div className="flex-1"><AktionsLeiste sozialform={sozialform} analog onAktion={aktion} /></div>
      </div>
      <span className="absolute right-4 top-3 z-[2] flex h-16 w-16 items-center justify-center rounded-full border-4 text-xl font-bold"
        style={{ background: t.hg, color: t.text, borderColor: t.ring }}>{Math.floor(zeit / 60)}:{String(zeit % 60).padStart(2, '0')}</span>
      <div className={`flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-2xl border-4 bg-white/70 px-8 ${aufgabe ? 'border-[#7FA6D6]' : 'border-dashed border-[#7FA6D6]'}`}>
        <Feld f={f} name="inhalt" as="div" label="Aufgabe" render={(t) => (t
          ? <p className={`whitespace-pre-line text-center font-bold leading-snug text-[#121721] ${aufgabeGroesse(t)}`}>{t}</p>
          : <p className="text-4xl font-bold text-[#7FA6D6]">Hier steht die Aufgabe</p>)} vorgabe={aufgabe} />
      </div>
      {(zusatz || nachbar) && (
        <div className="flex flex-wrap items-center gap-2 text-lg">
          {nachbar && <span className="rounded-full bg-white px-3 py-1 font-semibold text-[#2A4074]">Mit dem Nachbarn erlaubt</span>}
          {zusatz && <span className="min-w-0 flex-1 truncate rounded-xl bg-white/80 px-3 py-1 text-[#121721]"><span className="font-bold">Wer fertig ist:</span> {zusatz}</span>}
        </div>
      )}
      {hinweis && <AktionsHinweis art={hinweis} onEnde={() => setHinweis(null)} />}
    </div>
  );
}

/** aufgabe, sozialform (EA|PA|GA), minuten: Inhalte der Folie (befuellbareStandardfolien.js); ohne sie die bisherige Beispielansicht. */
export default function AnalogArbeitsTafel({ f, aufgabe = '', sozialform: start, minuten, zusatz = '', nachbar = false }) {
  const [sozialform, setSozialform] = React.useState(['EA', 'PA', 'GA'].includes(start) ? start : 'EA');
  React.useEffect(() => { if (['EA', 'PA', 'GA'].includes(start)) setSozialform(start); }, [start]);
  return <Inhalt key={`${sozialform}${minuten || ''}`} f={f} sozialform={sozialform} setSozialform={setSozialform} aufgabe={aufgabe} minuten={minuten} zusatz={zusatz} nachbar={nachbar} />;
}