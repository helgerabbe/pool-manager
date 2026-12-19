import React from 'react';
import { PenLine, Lightbulb, Info } from 'lucide-react';
import { CI_BOXEN } from '@/lib/folienCI';
import SozialSymbol from './SozialSymbol';
import AblaufKarten from './AblaufKarten';
import MindmapRaster from './MindmapRaster';
import SatzZeilen from './SatzZeilen';
import PartnersucheInhalt from './PartnersucheInhalt';
import SammlungInhalt from './SammlungInhalt';
import AbstimmungInhalt from './AbstimmungInhalt';
import EinschubInhalt from './EinschubInhalt';
import SatzImpulse from './SatzImpulse';
import RaumInhalt from './RaumInhalt';
import RundenInhalt from './RundenInhalt';
import ZufallInhalt from './ZufallInhalt';
import AblaufInhalt from './AblaufInhalt';
import { Feld, BildGriff } from '../griffe/Griffe';

// Überschrift jeder Vorlage als Griff (Konzept „Folien“): im Folienfenster direkt änderbar.
const Titel = ({ f }) => <Feld f={f} name="titel" as="h2" label="Überschrift" platzhalter="Überschrift" className={`text-[40px] font-bold leading-tight ${['brain-dump-', 'brainstorming-mindmap-'].some((praefix) => f.id?.startsWith(praefix)) ? 'break-words' : 'line-clamp-1'}`} />;
const Box = ({ art, children }) => {
  const b = CI_BOXEN[art];
  const Icon = art === 'merksatz' ? Lightbulb : art === 'hinweis' ? Info : PenLine;
  const klein = art === 'hinweis';
  return (
    <div className={`rounded-xl border-2 ${klein ? 'px-5 py-3' : 'flex-1 p-6'}`} style={{ background: b.hg, borderColor: b.rand, borderLeft: `6px solid ${b.akzent}`, color: b.text }}>
      <p className={`flex items-center gap-2 font-semibold ${klein ? 'mb-1 text-base' : 'mb-3 text-xl'}`}><Icon className={klein ? 'h-5 w-5' : 'h-6 w-6'} />{b.titel}</p>
      {children}
    </div>
  );
};

/** Inhalt je fester Vorlage; Texte sind begrenzt (line-clamp), damit nichts überläuft. */
// passiv = Schülergerät: Regiefolien zeigen dort nur an, die Steuerung (Ziehen, Nächste Runde) hat die Lehrkraft.
export default function VorlagenInhalt({ f, passiv }) {
  if (f.vorlage === 'raum') return <RaumInhalt f={f} />;
  if (f.vorlage === 'runden') return <RundenInhalt f={f} passiv={passiv} />;
  if (f.vorlage === 'zufall') return <ZufallInhalt f={f} passiv={passiv} />;
  if (f.vorlage === 'ablauf') return <AblaufInhalt f={f} />;
  if (f.vorlage === 'uebersicht') return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="pr-48"><Titel f={f} /><Feld f={f} name="untertitel" label="Untertitel" platzhalter="Untertitel" className="line-clamp-1 text-2xl text-[#3E5C8A]" /></div>
      <AblaufKarten karten={f.phasen} />
    </div>
  );
  if (f.vorlage === 'uebergang') return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
      <SozialSymbol form={f.sozialform} gross mitName />
      <Titel f={f} />
      <Feld f={f} name="satz" label="Satz" platzhalter="Ein Satz zur nächsten Phase" className="line-clamp-2 max-w-2xl text-[26px]" />
    </div>
  );
  if (f.mindmap_zeigen) return <div className="flex flex-1 flex-col gap-4">
    <Titel f={f} />
    <Feld f={f} name="satz" label="Einordnung" className="text-xl text-[#3E5C8A]" />
    <MindmapRaster zentrum={f.mindmap_zentrum} aeste={f.mindmap_aeste} />
  </div>;
  if (f.vorlage === 'impuls') return (
    <div className="flex min-h-0 flex-1 items-center justify-center py-4">
      <BildGriff f={f} label="Impuls-Bild" className="h-full max-w-[75%] rounded-xl object-contain shadow-lg"
        leer={<p className="text-2xl text-[#9AA1AE]">Hier erscheint der Impuls (Bild, Gegenstand oder Text).</p>} />
    </div>
  );
  if (f.vorlage === 'einschub') return <EinschubInhalt f={f} />;
  if (f.vorlage === 'entwurf') return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 rounded-2xl border-4 border-dashed border-[#9AA1AE] p-6">
      <p className="text-lg font-semibold uppercase tracking-wide text-[#9AA1AE]">{f.standard ? `Standardfolie: ${f.standard} · noch nicht gebaut` : 'Noch keine Standardfolie · Bauauftrag'}</p>
      <Titel f={f} />
      <p className="min-h-0 flex-1 overflow-y-auto whitespace-pre-line text-[18px] leading-snug">{f.beschreibung}</p>
    </div>
  );
  if (f.vorlage === 'satzanfaenge') return (
    <div className="flex flex-1 flex-col gap-6 pr-48">
      <Titel f={f} />
      <Box art="aufgabe"><Feld f={f} name="inhalt" label="Aufgabe" platzhalter="Aufgabe" className="mb-6 line-clamp-2 text-[24px] leading-snug" /><SatzImpulse impulse={f.satzimpulse} /></Box>
    </div>
  );
  if (f.vorlage === 'partnersuche') return <PartnersucheInhalt f={f} />;
  if (f.vorlage === 'sammlung') return <SammlungInhalt f={f} />;
  if (f.vorlage === 'abstimmung') return <AbstimmungInhalt f={f} />;
  if (f.vorlage === 'fokus') return (
    <div className="relative flex flex-1 flex-col gap-6">
      {f.bild_verblassend
        ? <BildGriff f={f} label="Bild" className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] w-full object-cover" style={{ WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 60%)', maskImage: 'linear-gradient(to bottom, transparent 0%, black 60%)' }} />
        : <BildGriff f={f} label="Bild" className="pointer-events-none absolute -bottom-28 -right-14 h-[95%] w-[58%] object-cover opacity-90" style={{ WebkitMaskImage: 'radial-gradient(ellipse at bottom right, black 45%, transparent 75%)', maskImage: 'radial-gradient(ellipse at bottom right, black 45%, transparent 75%)' }} />}
      <div className="relative max-w-[60%]"><Titel f={f} /><Feld f={f} name="satz" label="Satz" platzhalter="Wir wollen jetzt herausfinden, …" className="mt-4 line-clamp-3 text-[30px] leading-snug text-[#3E5C8A]" /></div>
    </div>
  );
  if (f.vorlage === 'sicherung') return (
    <div className="flex flex-1 flex-col gap-5 pr-48"><Titel f={f} />
      <Box art="merksatz"><ul className="space-y-2 text-[22px]">{(f.punkte || []).slice(0, 4).map((p, i) => <li key={i} className={f.punkte.length === 1 ? 'whitespace-pre-wrap break-words' : 'line-clamp-1'}>• {p}</li>)}</ul></Box>
    </div>
  );
  if (f.inhalt || (f.tablet_mitlesen && f.vorlage === 'phase')) return (
    <div className="flex flex-1 flex-col gap-4 pr-16">
      <div className="pr-32"><Titel f={f} /></div>
      <Box art="hinweis"><Feld f={f} name="methodisch" label="Hinweis zum Vorgehen" platzhalter="So gehst du vor" render={(t) => <SatzZeilen text={t} groesse={20} min={16} />} /></Box>
      <Box art="aufgabe"><Feld f={f} name="inhalt" label="Aufgabe" platzhalter="Aufgabe" render={(t) => <SatzZeilen text={t} groesse={28} min={20} className="font-semibold" />} /></Box>
    </div>
  );
  return (
    <div className="flex flex-1 flex-col gap-5 pr-48">
      <Titel f={f} />
      <Box art="aufgabe">
        <Feld f={f} name="auftrag" label="Auftrag" platzhalter="Hier steht die Aufgabe der Stunde." className="line-clamp-4 text-[24px] leading-snug" />
      </Box>
      {f.hinweis && <Feld f={f} name="hinweis" label="Hinweis" className="line-clamp-1 text-xl text-[#24553A]" />}
    </div>
  );
}