import React, { useState } from 'react';
import { CheckCircle2, Users, User, UsersRound } from 'lucide-react';
import { Feld, Funktionsfeld } from '../griffe/Griffe';
import { useKanal } from '../live/Kanal';
import { partnerPaare, paarNummer } from '@/lib/partnerPaare';

const zusatz = 'flex items-center gap-1 rounded-full border border-[#D6DCE5] bg-white px-2 py-0.5 text-[10px] text-[#4B5565]';

/** Echte Folie (Etappe 7): Satz als Griff, Name eintragen; mit Kanal (Live, Probelauf) wird gemeldet
 *  und das Paar erscheint erst, wenn beide sich gegenseitig eingetragen haben. Keine erfundenen Namen. */
function EchterPartnerSchueler({ folie }) {
  const kanal = useKanal();
  const [name, setName] = useState('');
  const [allein, setAllein] = useState(false);
  const { gruppen, je } = partnerPaare(kanal?.meldungen, kanal?.teilnehmer);
  const ich = kanal?.ich;
  const nr = ich ? paarNummer(gruppen, ich) : null;
  const andere = (kanal?.teilnehmer || []).filter((n) => n !== ich);
  const eintragen = () => { if (name.trim()) { setAllein(false); kanal?.senden('partner', { mit: name.trim() }); } };
  const alleinMelden = () => { setAllein(true); kanal?.senden('partner', { allein: true }); };
  const gemeldet = ich && je[ich];
  return (
    <div className="w-52 space-y-2 text-xs">
      <Feld f={folie} name="satz" vorgabe="Such dir einen Partner." label="Auftrag" platzhalter="Such dir einen Partner." className="font-semibold" />
      <Funktionsfeld f={folie} name="eintragen" label="Partner eintragen">
        <div className="space-y-2">
          <div className="flex gap-1">
            <input list="partner-namen" value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && eintragen()} placeholder="Mit wem arbeitest du?" className="min-w-0 flex-1 rounded-lg border border-[#D6DCE5] bg-white px-2 py-1" />
            <button onClick={eintragen} className="rounded-lg bg-[#2A4074] px-2 text-white">OK</button>
          </div>
          <datalist id="partner-namen">{andere.map((n) => <option key={n} value={n} />)}</datalist>
          <button onClick={alleinMelden} className={zusatz}><User className="h-3 w-3" />Ich arbeite allein</button>
          {nr ? <div className="flex items-center gap-1 rounded-lg bg-[#DCEBE1] px-2 py-1 text-[#24553A]"><CheckCircle2 className="h-3.5 w-3.5" />Ihr seid Partner <Users className="h-3 w-3" />{nr}</div>
            : allein ? <div className="flex items-center gap-1 rounded-lg bg-[#FBF3D5] px-2 py-1 text-[#6B4423]"><User className="h-3.5 w-3.5" />Anfrage gesendet: Ich arbeite allein</div>
            : gemeldet ? <p className="text-[#6A7181]">Eingetragen. Sobald {je[ich].mit} dich auch einträgt, seid ihr Partner.</p>
            : null}
        </div>
      </Funktionsfeld>
    </div>
  );
}

/** Partner finden – Schüleransicht mit Zusatzoptionen „zu dritt“ und „allein“.
 *  folie = echte Folie einer Stunde; ohne folie die Beispielansicht der Galerie. */
export default function PartnerSchueler({ folie }) {
  if (folie) return <EchterPartnerSchueler folie={folie} />;
  return <BeispielPartnerSchueler />;
}

function BeispielPartnerSchueler() {
  const [wahl, setWahl] = useState('paar');
  const ergebnis = {
    paar: <><CheckCircle2 className="h-3.5 w-3.5" />Ihr seid Partner <Users className="h-3 w-3" />7</>,
    drei: <><CheckCircle2 className="h-3.5 w-3.5" />Ihr seid zu dritt <Users className="h-3 w-3" />8</>,
    allein: <><User className="h-3.5 w-3.5" />Anfrage gesendet: Ich arbeite allein</>,
  }[wahl];
  return (
    <div className="w-52 space-y-2 text-xs">
      <p className="font-semibold">Such dir einen Partner.</p>
      <div className="rounded-lg border border-[#D6DCE5] bg-white px-2 py-1 text-[#9AA3B2]">Mit wem arbeitest du? Lea …{wahl === 'drei' && ' + Tim …'}</div>
      <div className="flex flex-wrap gap-1">
        <button onClick={() => setWahl(wahl === 'drei' ? 'paar' : 'drei')} className={zusatz}><UsersRound className="h-3 w-3" />Wir sind zu dritt</button>
        <button onClick={() => setWahl(wahl === 'allein' ? 'paar' : 'allein')} className={zusatz}><User className="h-3 w-3" />Ich arbeite allein</button>
      </div>
      <div className={`flex items-center gap-1 rounded-lg px-2 py-1 ${wahl === 'allein' ? 'bg-[#FBF3D5] text-[#6B4423]' : 'bg-[#DCEBE1] text-[#24553A]'}`}>{ergebnis}</div>
    </div>
  );
}