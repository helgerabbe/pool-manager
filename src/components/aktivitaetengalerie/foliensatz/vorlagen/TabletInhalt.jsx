import React from 'react';
import { PenLine, Hand, Users } from 'lucide-react';
import { CI_BOXEN } from '@/lib/folienCI';
import VorlagenInhalt from './VorlagenInhalt';
import TippHilfe from './TippHilfe';
import SatzanfaengeTablet from './SatzanfaengeTablet';
import LueckentextTabletInhalt from './LueckentextTabletInhalt';
import ZuordnenTabletInhalt from './ZuordnenTabletInhalt';
import ReihenfolgeTabletInhalt from './ReihenfolgeTabletInhalt';
import RichtigFalschTabletInhalt from './RichtigFalschTabletInhalt';
import MultipleChoiceTabletInhalt from './MultipleChoiceTabletInhalt';
import BildbeschriftungTabletInhalt from './BildbeschriftungTabletInhalt';
import ZuordnungstrainingTabletInhalt from './ZuordnungstrainingTabletInhalt';
import KiQuizTabletInhalt from './KiQuizTabletInhalt';
import MaterialaufgabeTabletInhalt from './MaterialaufgabeTabletInhalt';
import SprechaufgabeTabletInhalt from './SprechaufgabeTabletInhalt';
import { Feld } from '../griffe/Griffe';
import { useKanal } from '../live/Kanal';

const auf = CI_BOXEN.aufgabe;
const AufgabeOben = ({ f }) => (
  <div className="rounded-xl border-2 px-5 py-3" style={{ background: auf.hg, borderColor: auf.rand, borderLeft: `6px solid ${auf.akzent}`, color: auf.text }}>
    <Feld f={f} name="methodisch" label="Hinweis zum Vorgehen" platzhalter="So gehst du vor" className="whitespace-pre-line text-sm text-[#6A7181]" />
    <Feld f={f} name="inhalt" as="div" label="Aufgabe" platzhalter="Aufgabe" render={(t) => (
      <div className="mt-1 whitespace-pre-line text-[22px] font-semibold leading-snug">
        {/[\r\n]/.test(t) ? t : (t || '').split(/(?<=\?)\s+/).map((z, i) => <p key={i}>{z}</p>)}
      </div>
    )} />
  </div>
);

/** Tablet-Ansicht (Schülergerät): optional Schrittfortschritt, Aufgabe kompakt oben, Arbeitsfläche darunter. */
export default function TabletInhalt({ f, arbeitsflaeche }) {
  // Schrittfortschritt sitzt kompakt in der Kopfleiste (VorlageRahmen → SchrittPunkte).
  if (arbeitsflaeche || f.placemat) return <div className="flex flex-1 flex-col gap-4">
    <h2 className="text-[36px] font-bold leading-tight">{f.titel}</h2>
    <AufgabeOben f={f} />
    {arbeitsflaeche}
  </div>;
  return <Inhalt f={f} />;
}

function Inhalt({ f }) {
  if (['raum', 'runden', 'zufall', 'ablauf'].includes(f.vorlage)) return <VorlagenInhalt f={f} passiv />;
  if (f.vorlage === 'satzanfaenge') return <SatzanfaengeTablet f={f} />;
  if (f.vorlage === 'lueckentext') return (
    <div className="flex min-h-0 flex-1 flex-col"><LueckentextTabletInhalt /></div>
  );
  if (f.vorlage === 'sprechaufgabe') return (
    <div className="flex min-h-0 flex-1 flex-col"><SprechaufgabeTabletInhalt /></div>
  );
  if (f.vorlage === 'materialaufgabe') return (
    <div className="flex min-h-0 flex-1 flex-col"><MaterialaufgabeTabletInhalt /></div>
  );
  if (f.vorlage === 'ki_quiz') return (
    <div className="flex min-h-0 flex-1 flex-col"><KiQuizTabletInhalt /></div>
  );
  if (f.vorlage === 'zuordnungstraining') return (
    <div className="flex min-h-0 flex-1 flex-col"><ZuordnungstrainingTabletInhalt /></div>
  );
  if (f.vorlage === 'bildbeschriftung') return (
    <div className="flex min-h-0 flex-1 flex-col"><BildbeschriftungTabletInhalt /></div>
  );
  if (f.vorlage === 'multiple_choice') return (
    <div className="flex min-h-0 flex-1 flex-col"><MultipleChoiceTabletInhalt /></div>
  );
  if (f.vorlage === 'richtig_falsch') return (
    <div className="flex min-h-0 flex-1 flex-col"><RichtigFalschTabletInhalt /></div>
  );
  if (f.vorlage === 'reihenfolge') return (
    <div className="flex min-h-0 flex-1 flex-col"><ReihenfolgeTabletInhalt /></div>
  );
  if (f.vorlage === 'zuordnen') return (
    <div className="flex min-h-0 flex-1 flex-col"><ZuordnenTabletInhalt /></div>
  );
  if (f.vorlage === 'phase' && f.phase === 'Share') return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="flex flex-1 flex-col rounded-xl border-2 border-[#E4E1DA] bg-white p-5">
        <p className="mb-2 flex items-center gap-2 text-lg font-semibold text-[#6A7181]"><Users className="h-5 w-5" /> Euer Ergebnis aus der Pair-Phase</p>
        <p className="flex-1 text-xl text-[#9AA1AE]">Hier steht, was ihr zu zweit festgehalten habt.</p>
      </div>
      <button className="flex items-center gap-2 self-start rounded-xl bg-[#FBE3CF] px-6 py-3 text-xl font-semibold text-[#8A4B1E]"><Hand className="h-6 w-6" /> Ich möchte etwas sagen</button>
    </div>
  );
  if (f.vorlage === 'phase' || f.vorlage === 'impuls') return (
    <div className="relative flex flex-1 flex-col gap-4">
      {f.tipps?.length > 0 && <div className="relative h-0 self-end"><TippHilfe tipps={f.tipps} /></div>}
      <div className="flex min-h-[420px] flex-1 flex-col rounded-xl border-2 border-[#C9CED8] bg-white p-5">
        <p className="mb-2 flex items-center gap-2 text-lg font-semibold text-[#6A7181]"><PenLine className="h-5 w-5" />{f.phase === 'Pair' ? 'Gemeinsames Notizfeld (Partner 7)' : 'Meine Ideen'}</p>
        <textarea className="flex-1 resize-none bg-transparent text-xl outline-none" placeholder={f.phase === 'Pair' ? 'Haltet hier eure Einigung fest …' : 'Schreibe hier deine Ideen auf …'} />
      </div>
    </div>
  );
  if (f.vorlage === 'sammlung') return <SammlungGeraet f={f} />;
  return <VorlagenInhalt f={f} />;
}

/** Schülergerät der Sammlung: eigene Notizen; „Ich möchte etwas sagen“ meldet sich an der Tafel (Kanal). */
function SammlungGeraet({ f }) {
  const kanal = useKanal();
  return (
    <div className="flex flex-1 flex-col gap-4 pr-48">
      <div>
        <Feld f={f} name="titel" as="h2" label="Überschrift" platzhalter="Überschrift" className="text-[36px] font-bold leading-tight" />
        <Feld f={f} name="frage" label="Leitfrage" platzhalter="Leitfrage der Sammlung" className="text-xl text-[#3E5C8A]" />
      </div>
      <div className="flex flex-1 flex-col rounded-xl border-2 border-[#E4E1DA] bg-white p-5">
        <p className="mb-2 flex items-center gap-2 text-lg font-semibold text-[#6A7181]"><PenLine className="h-5 w-5" /> Deine Notizen</p>
        <p className="flex-1 text-xl text-[#9AA1AE]">Hier steht, was du vorher aufgeschrieben hast. Die Sammlung siehst du an der Tafel.</p>
      </div>
      <button type="button" onClick={() => kanal?.senden('melden', {})} className="flex items-center gap-2 self-start rounded-xl bg-[#FBE3CF] px-6 py-3 text-xl font-semibold text-[#8A4B1E]"><Hand className="h-6 w-6" /> Ich möchte etwas sagen</button>
    </div>
  );
}