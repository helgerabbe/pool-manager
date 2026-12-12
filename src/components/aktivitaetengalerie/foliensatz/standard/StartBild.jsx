import React, { useState } from 'react';
import { CI_BOXEN } from '@/lib/folienCI';
import { Feld, Funktionsfeld, BildGriff, GriffKontext } from '../griffe/Griffe';
const zeilen = (l) => (l || []).map((x) => String(x).trim()).filter(Boolean);

const BILD = 'https://media.base44.com/images/public/69cb7e99726da2a1d81bee50/eb6a96219_generated_image.png';
const ABLAUF = ['Wiederholung', 'Partnerarbeit: Gründe sammeln', 'Ergebnisse vergleichen'];
const ECKE = 'radial-gradient(ellipse at bottom right, black 45%, transparent 75%)';

/** Standardfolie „Stundenstart“: Tablet nur Fach, Einheit, Thema; Tafel zusätzlich Ziel und Ablauf (zuschaltbar). */
// folie = echte Folie (Etappe 7): Kennzeile, Thema, Stundenziel und Ablauf als Griffe, eigenes Bild; ohne folie die Galerie-Ansicht.
export default function StartBild({ ansicht, folie, kopf }) {
  if (folie) return <EchterStart ansicht={ansicht} f={folie} kopf={kopf} />;
  return <BeispielStart ansicht={ansicht} />;
}

function EchterStart({ ansicht, f, kopf }) {
  const k = React.useContext(GriffKontext);
  const m = CI_BOXEN.merksatz;
  const lehrer = ansicht === 'lehrer';
  return (
    <div className="min-h-[170px] w-full space-y-1 text-[10px] [&>*]:relative [&>*]:z-10">
      <Feld f={f} name="kennung" vorgabe={[kopf?.einheit, kopf?.thema && `Einheit: ${kopf.thema}`].filter(Boolean).join(' · ')} label="Kennzeile" platzhalter="Fach · Einheit" className="text-[#6A7181]" />
      <Feld f={f} name="titel" label="Thema der Stunde" platzhalter="Thema der Stunde" className="text-base font-bold" />
      {lehrer && (f.ziel || k) && (
        <div className="mr-24 rounded-lg border px-2 py-1" style={{ background: m.hg, borderColor: m.rand, color: m.text }}>
          <Feld f={f} name="ziel" label="Stundenziel" platzhalter="Am Ende der Stunde kannst du …" />
        </div>
      )}
      {lehrer && (zeilen(f.ablauf).length > 0 || k) && (
        <div className="relative z-10"><b>Heute:</b>
          <Feld f={f} name="ablauf" as="div" liste label="Ablauf (eine Zeile je Schritt)" render={(l) => (zeilen(l).length
            ? <ol className="ml-4 list-decimal">{zeilen(l).map((a, i) => <li key={i}>{a}</li>)}</ol>
            : <p className="ml-4 text-[#9AA1AE]">Schritte rechts eintragen</p>)} />
        </div>
      )}
      <BildGriff f={f} label="Bild" className="!absolute !z-0 -bottom-[3%] -right-[3%] h-[55%] w-[42%] object-cover" style={{ WebkitMaskImage: ECKE, maskImage: ECKE }} />
    </div>
  );
}

function BeispielStart({ ansicht }) {
  const [ziel, setZiel] = useState(true);
  const [ablauf, setAblauf] = useState(true);
  const m = CI_BOXEN.merksatz;
  const lehrer = ansicht === 'lehrer';
  const schalter = (an, set, l) => <button onClick={() => set(!an)} className={`rounded-full border px-1.5 text-[8px] leading-4 ${an ? 'bg-[#DCEBE1] text-[#24553A]' : 'bg-white text-[#6A7181]'}`}>{l}: {an ? 'an' : 'aus'}</button>;
  return (
    <div className="min-h-[170px] w-full space-y-1 text-[10px] [&>*]:relative [&>*]:z-10">
      {lehrer && <div className="flex gap-1">{schalter(ziel, setZiel, 'Stundenziel')}{schalter(ablauf, setAblauf, 'Ablauf')}</div>}
      <p className="text-[#6A7181]">Erdkunde · Einheit: Stadt und Land</p>
      <p className="text-base font-bold">Warum ziehen Menschen in die Stadt?</p>
      {lehrer && ziel && <div className="mr-24 rounded-lg border px-2 py-1" style={{ background: m.hg, borderColor: m.rand, color: m.text }}>Am Ende der Stunde kannst du drei Gründe für den Umzug in die Stadt erklären.</div>}
      {lehrer && ablauf && (
        <div className="relative z-10"><b>Heute:</b>
          <ol className="ml-4 list-decimal">{ABLAUF.map((a) => <li key={a}>{a}</li>)}</ol>
        </div>
      )}
      <img src={BILD} alt="Jemand packt einen Umzugskarton" className="!absolute !z-0 -bottom-[3%] -right-[3%] h-[55%] w-[42%] object-cover"
        style={{ WebkitMaskImage: ECKE, maskImage: ECKE }} />
    </div>
  );
}