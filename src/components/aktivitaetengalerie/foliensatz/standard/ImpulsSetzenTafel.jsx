import React from 'react';
import { Search } from 'lucide-react';
import { Feld, BildGriff, GriffKontext } from '../griffe/Griffe';

const BEISPIEL_BILD = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600';

/** Standardfolie „Impuls setzen (Material/Quelle)“ an der Tafel: Gegenstand, optionales Bild, Untersuchungsimpuls. */
// folie = echte Folie einer Stunde: Einleitung (satz), Gegenstand (inhalt, sonst Titel), Zusatz (untertitel),
// Untersuchungsimpuls (auftrag) und eigenes Bild als Griffe (Etappe 7); ohne folie die Beispielansicht der Galerie.
export default function ImpulsSetzenTafel({ folie, bild = BEISPIEL_BILD }) {
  if (folie) return <EchteImpulsTafel f={folie} />;
  return (
    <div className="absolute inset-0 flex items-start gap-[5%] px-[7%] pt-[11%]">
      <div className="flex min-w-0 flex-1 flex-col gap-[0.6em] text-[2.3cqw]">
        <p className="whitespace-nowrap text-[#6A7181]">Wir schauen uns jetzt genauer an:</p>
        <p className="font-display text-[2em] font-bold leading-tight">„Hard Land“<span className="block text-[0.6em] font-semibold text-[#6A7181]">von Benedict Wells</span></p>
        <div className="flex gap-2 rounded-xl bg-[#E3F1EF] p-[0.8em] leading-snug text-[#24504A]">
          <Search className="mt-0.5 h-[1.2em] w-[1.2em] shrink-0" />
          <p>Nimm das Buch in die Hand. Schau dir Vorder- und Rückseite an, blättere es durch und lies die ersten Seiten. Lass es auf dich wirken.</p>
        </div>
      </div>
      {bild && (
        <div className="w-[32%] shrink-0 rotate-2 bg-white p-[1.2%] shadow-md">
          <img src={bild} alt="" className="aspect-[4/5] w-full object-cover" />
        </div>
      )}
    </div>
  );
}
function EchteImpulsTafel({ f }) {
  const k = React.useContext(GriffKontext);
  return (
    <div className="absolute inset-0 flex items-start gap-[5%] px-[7%] pt-[11%]">
      <div className="flex min-w-0 flex-1 flex-col gap-[0.6em] text-[2.3cqw]">
        <Feld f={f} name="satz" vorgabe="Wir schauen uns jetzt genauer an:" label="Einleitung" className="text-[#6A7181]" />
        <div className="font-display text-[2em] font-bold leading-tight">
          <Feld f={f} name="inhalt" as="span" vorgabe={f.titel || ''} label="Gegenstand" platzhalter="Gegenstand, z. B. Buch S. 45" className="block" />
          <Feld f={f} name="untertitel" as="span" label="Zusatz" platzhalter="Zusatz, z. B. von wem" className="block text-[0.6em] font-semibold text-[#6A7181]" />
        </div>
        {(f.auftrag || k) && (
          <div className="flex gap-2 rounded-xl bg-[#E3F1EF] p-[0.8em] leading-snug text-[#24504A]">
            <Search className="mt-0.5 h-[1.2em] w-[1.2em] shrink-0" />
            <Feld f={f} name="auftrag" label="Untersuchungsimpuls" platzhalter="Was die Schüler damit tun: anschauen, durchblättern, …" className="min-w-0 flex-1" />
          </div>
        )}
      </div>
      {(f.bild || k) && (
        <div className={`w-[32%] shrink-0 ${f.bild ? 'rotate-2 bg-white p-[1.2%] shadow-md' : ''}`}>
          <BildGriff f={f} label="Bild des Materials" className="aspect-[4/5] w-full object-cover" leer={<span />} />
        </div>
      )}
    </div>
  );
}
