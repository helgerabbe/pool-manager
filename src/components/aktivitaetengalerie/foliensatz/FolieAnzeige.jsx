import React from 'react';
import FolieVorschau from './FolieVorschau';
import VorlageRahmen from './vorlagen/VorlageRahmen';
import VorlagenInhalt from './vorlagen/VorlagenInhalt';
import TabletInhalt from './vorlagen/TabletInhalt';
import BrainDumpTablet from './vorlagen/BrainDumpTablet';
import BrainstormingTablet from './vorlagen/BrainstormingTablet';
import CiStandardBild from './CiStandardBild';
import PartnerTafel from './standard/PartnerTafel';
import { ANKUENDIGUNG_BEISPIEL } from './standard/AnkuendigungBild';
import { AnsichtKontext } from './griffe/Griffe';
import ElementInhalt from '@/components/foliendesigner/ElementInhalt';
import FreieSchreibflaeche from '@/components/foliendesigner/FreieSchreibflaeche';

// Nur diese älteren Standardfolien sind kleine Skizzen und werden vergrößert (1,8-fach). Damit sie danach genau die
// Folienbreite füllen statt links und rechts abgeschnitten zu werden, sind sie vorher 55 % breit (2026-12-12).
// Alle anderen (auch jede neue Standardfolie) füllen die Folie selbst und werden nie vergrößert.
const SKIZZE = ['positionierung', 'abstimmung', 'sammlung', 'sammlung_procontra', 'einschub', 'begruessung', 'reflexion', 'lernort', 'aufgabenerklaerung', 'zuhoeren', 'partner_analog', 'partner', 'klassenmodus', 'start'];
// Diese sind nur auf dem Schülergerät kleine Skizzen (die Tafel füllt die Folie selbst).
const SKIZZE_GERAET = ['kartenabfrage'];

/** Zeigt eine Folie: neue Folien über feste Vorlagen, ältere Folien über die freien Elemente. */
export default function FolieAnzeige({ folie, ansicht = 'lehrer', klein, kopf, arbeitsflaeche, vorschau, schreibstand, setSchreibstand, schreibSchritt, brainDumpGruppe }) {
  const [notizen, setNotizen] = React.useState({});
  const [lokal, setLokal] = React.useState({});
  const stand = schreibstand ?? lokal;
  const schreiben = (feld, wert) => (setSchreibstand || setLokal)((alt) => ({ ...alt, [feld]: wert }));
  const brainFeld = (feld) => `brain-dump:${brainDumpGruppe ?? 'vorschau'}:${feld}`;
  const elementZeigen = (el) => {
    if (el.typ !== 'schreibflaeche') return <ElementInhalt el={el} />;
    if (ansicht !== 'schueler') return null;
    const feld = `folie:${schreibSchritt ?? folie.id}:${el.id}`;
    return <FreieSchreibflaeche key={feld} statisch={!!klein} striche={stand[feld] || []} onAendern={(wert) => schreiben(feld, wert)} />;
  };
  const brainDumpTablet = ansicht === 'schueler' && folie.kanal === 'digital' && folie.brain_dump_tablet && !arbeitsflaeche;
  // Freie Folie: das Schülergerät kann genau die Tafel zeigen (Folienfenster „wie die Tafel“).
  if (!folie.vorlage) return <FolieVorschau elemente={ansicht === 'schueler' && folie.schueler_wie_tafel ? folie.lehrer : folie[ansicht]} folientyp={folie.folientyp} klein={klein} elementZeigen={elementZeigen} />;
  // AnsichtKontext: Griffe der Vorlage wissen, ob Tafel oder Schülergerät (Lage je Ansicht).
  return (
    <AnsichtKontext.Provider value={ansicht}>
    <VorlageRahmen folie={folie} klein={klein} vorschau={vorschau} elementZeigen={elementZeigen} tablet={ansicht === 'schueler' && folie.vorlage !== 'standard'} kopf={[kopf?.einheit ?? 'Fach', kopf?.thema ?? 'Thema der Einheit'].filter(Boolean).join(' · ')}>
      {folie.vorlage === 'standard' && folie.standard === 'partner' && ansicht === 'lehrer'
        ? <PartnerTafel folie={folie} />
        : folie.vorlage === 'standard' && folie.standard === 'ankuendigung'
        // Echte Ankündigung: eigener Text und eigenes Bild, kein Beispiel mehr (Etappe 7).
        ? <VorlagenInhalt f={{ ...ANKUENDIGUNG_BEISPIEL, ...folie, vorlage: 'fokus', titel: folie.titel ?? '', satz: folie.satz ?? folie.text ?? '', bild: folie.bild ?? null }} />
        : folie.vorlage === 'standard'
        ? <div className={`flex flex-1 items-center justify-center ${SKIZZE.includes(folie.standard) || (ansicht === 'schueler' && SKIZZE_GERAET.includes(folie.standard)) ? 'mx-auto w-[55%] origin-center scale-[1.8]' : 'w-full'}`}><CiStandardBild art={folie.standard} ansicht={ansicht} folie={folie} kopf={kopf} /></div>
        : ansicht === 'schueler' && folie.brainstorming_tablet && folie.kanal === 'digital' && !arbeitsflaeche ? <BrainstormingTablet folie={folie} stand={notizen} schreiben={(feld, wert) => setNotizen((n) => ({ ...n, [feld]: wert }))} />
        : brainDumpTablet ? <BrainDumpTablet key={folie.brain_dump_tablet} folie={folie} notizen={notizen} schreiben={(feld, text) => setNotizen((n) => ({ ...n, [feld]: text }))} striche={{ abruf: stand[brainFeld('abruf')] || [], abgleich: stand[brainFeld('abgleich')] || [] }} zeichnen={(feld, wert) => schreiben(brainFeld(feld), wert)} />
        : ansicht === 'schueler' && !folie.tablet_mitlesen ? <TabletInhalt f={folie} arbeitsflaeche={arbeitsflaeche} /> : <VorlagenInhalt f={folie} />}
      {ansicht === 'lehrer' && arbeitsflaeche}
    </VorlageRahmen>
    </AnsichtKontext.Provider>
  );
}