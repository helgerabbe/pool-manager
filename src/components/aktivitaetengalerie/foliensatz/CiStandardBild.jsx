import ImpulsSetzenTafel from './standard/ImpulsSetzenTafel';
import React from 'react';
import PartnerAnalogBild from './standard/PartnerAnalogBild';
import { Users, Network, User } from 'lucide-react';
import { CI_TIMER } from '@/lib/folienCI';
import ArbeitsphaseTafel from './tafel/ArbeitsphaseTafel';
import TafelVorschau from './tafel/TafelVorschau';
import AnalogArbeitsTafel from './tafel/AnalogArbeitsTafel';
import KlassenLueckentextTafel from './tafel/KlassenLueckentextTafel';
import LueckentextTablet from './standard/LueckentextTablet';
import KlassenZuordnenTafel from './tafel/KlassenZuordnenTafel';
import KlassenReihenfolgeTafel from './tafel/KlassenReihenfolgeTafel';
import KlassenRichtigFalschTafel from './tafel/KlassenRichtigFalschTafel';
import KlassenMultipleChoiceTafel from './tafel/KlassenMultipleChoiceTafel';
import KlassenBildbeschriftungTafel from './tafel/KlassenBildbeschriftungTafel';

const timer = <span className="rounded-full px-1.5 font-semibold" style={{ background: CI_TIMER.normal.hg, color: CI_TIMER.normal.text }}>4:30</span>;
import PartnerSchueler from './standard/PartnerSchueler';
import PartnerLehrer from './standard/PartnerLehrer';
import BegruessungBild from './standard/BegruessungBild';
import ZuhoerenBild from './standard/ZuhoerenBild';
import AufgabenerklaerungBild from './standard/AufgabenerklaerungBild';
import LernortBild from './standard/LernortBild';
import ReflexionBild from './standard/ReflexionBild';
import StartBild from './standard/StartBild';
import AnkuendigungBild from './standard/AnkuendigungBild';
import PositionierungBild from './standard/PositionierungBild';
import ProContraBild from './standard/ProContraBild';
import EinschubBild from './standard/EinschubBild';
import IrritierenBild from './standard/IrritierenBild';
import SammlungBild from './standard/SammlungBild';
import KartenabfrageBild from './standard/KartenabfrageBild';
import AbstimmungBild from './standard/AbstimmungBild';

// Aufgabentext auf kleinen Skizzen (Aufgabenerklärung, Klassenmodus): klein, damit er in die Fläche passt.
const skizzenText = (t) => (t.length <= 50 ? 'text-sm' : 'text-[10px] leading-snug');
const geraetText = (t) => (t ? <p className="max-w-md whitespace-pre-line text-xs"><span className="font-semibold">Aufgabe:</span> {t}</p> : null);

/** Skizze einer Standardfolie, je Ansicht (schueler | lehrer). folie: befindet sich die Standardfolie in einem
 *  Foliensatz, trägt sie evtl. eigene Inhalte (inhalt, sozialform, minuten; siehe befuellbareStandardfolien.js). */
export default function CiStandardBild({ art, ansicht, folie = {}, kopf }) {
  // echt = eine Folie aus einer Stunde (nicht die Beispielansicht der Galerie): zeigt ihren Inhalt, mit Griffen.
  const echt = !!folie.standard ? folie : null;
  const aufgabe = (folie.inhalt || '').trim();
  if (art === 'ankuendigung') return <AnkuendigungBild />;
  if (art === 'positionierung') return <PositionierungBild ansicht={ansicht} folie={echt} />;
  if (art === 'abstimmung') return <AbstimmungBild ansicht={ansicht} folie={echt} />;
  if (art === 'kartenabfrage') return <KartenabfrageBild ansicht={ansicht} folie={echt} />;
  if (art === 'sammlung') return <SammlungBild ansicht={ansicht} folie={echt} />;
  if (art === 'sammlung_procontra') return <ProContraBild ansicht={ansicht} folie={echt} />;
  if (art === 'einschub') return <EinschubBild ansicht={ansicht} folie={echt} />;
  if (art === 'irritieren') return <IrritierenBild ansicht={ansicht} folie={echt} />;
  if (art === 'impuls') return <div className="relative aspect-video w-full [container-type:inline-size]"><ImpulsSetzenTafel folie={echt} /></div>;
  if (art === 'begruessung') return <BegruessungBild ansicht={ansicht} folie={echt} fach={kopf?.einheit} />;
  if (art === 'start') return <StartBild ansicht={ansicht} folie={echt} kopf={kopf} />;
  if (art === 'reflexion') return <ReflexionBild ansicht={ansicht} folie={echt} />;
  if (art === 'lernort') return <LernortBild ansicht={ansicht} folie={echt} />;
  if (art === 'aufgabenerklaerung') return <AufgabenerklaerungBild ansicht={ansicht} aufgabe={aufgabe} f={echt} />;
  if (art === 'zuhoeren') return <ZuhoerenBild ansicht={ansicht} folie={echt} />;
  if (art === 'partner_analog') return <PartnerAnalogBild />;
  if (art === 'partner') return ansicht === 'schueler' ? <PartnerSchueler folie={echt} /> : <PartnerLehrer />;
  if (art === 'klassenmodus') return ansicht === 'schueler' ? <p className="text-xs">Kein Gerät · die Klasse löst gemeinsam an der Tafel</p> : (
    <div className={`flex min-h-[6rem] w-full items-center justify-center rounded-xl border-2 bg-white/70 px-3 py-2 ${aufgabe ? 'border-[#7FA6D6]' : 'border-dashed border-[#7FA6D6]'}`}>
      {aufgabe ? <p className={`whitespace-pre-line text-center font-bold text-[#121721] ${skizzenText(aufgabe)}`}>{aufgabe}</p> : <p className="text-sm font-bold text-[#7FA6D6]">Hier liegt die Übung, die wir gemeinsam lösen</p>}
    </div>
  );
  if (art === 'lueckentext') return ansicht === 'schueler' ? <LueckentextTablet /> : <TafelVorschau><KlassenLueckentextTafel /></TafelVorschau>;
  if (art === 'bildbeschriftung') return <TafelVorschau><KlassenBildbeschriftungTafel /></TafelVorschau>;
  if (art === 'multiple_choice') return <TafelVorschau scroll><KlassenMultipleChoiceTafel /></TafelVorschau>;
  if (art === 'richtig_falsch') return <TafelVorschau scroll><KlassenRichtigFalschTafel /></TafelVorschau>;
  if (art === 'reihenfolge') return <TafelVorschau><KlassenReihenfolgeTafel /></TafelVorschau>;
  if (art === 'zuordnen') return <TafelVorschau><KlassenZuordnenTafel /></TafelVorschau>;
  if (art === 'arbeitsphase_analog') return ansicht === 'schueler' ? <div className="space-y-1 text-center"><p className="text-xs">Kein Gerät · die Aufgabe steht an der Tafel</p>{geraetText(aufgabe)}</div> : <TafelVorschau><AnalogArbeitsTafel f={echt} aufgabe={aufgabe} sozialform={folie.sozialform} minuten={folie.minuten} zusatz={folie.zusatz} nachbar={!!folie.nachbar} /></TafelVorschau>;
  const minuten = Number(folie.minuten) || null;
  if (art === 'einzelphase') return ansicht === 'schueler' ? <div className="space-y-1 text-center"><p className="text-xs">Aufgabe auf dem Gerät · oben rechts <User className="inline h-3 w-3" /> {timer}</p>{geraetText(aufgabe)}</div> : <TafelVorschau><ArbeitsphaseTafel f={echt} sozialform="EA" aufgabe={aufgabe} minuten={minuten} zusatz={folie.zusatz} /></TafelVorschau>;
  if (art === 'partnerphase') return ansicht === 'schueler' ? <div className="space-y-1 text-center"><p className="text-xs">Aufgabe auf dem Gerät · oben rechts <Users className="inline h-3 w-3" />7 {timer}</p>{geraetText(aufgabe)}</div> : <TafelVorschau><ArbeitsphaseTafel f={echt} sozialform="PA" aufgabe={aufgabe} minuten={minuten} zusatz={folie.zusatz} /></TafelVorschau>;
  return ansicht === 'schueler' ? <div className="space-y-1 text-center"><p className="text-xs">Aufgabe auf dem Gerät · oben rechts <Network className="inline h-3 w-3" />B {timer}</p>{geraetText(aufgabe)}</div> : <TafelVorschau><ArbeitsphaseTafel f={echt} sozialform="GA" aufgabe={aufgabe} minuten={minuten} zusatz={folie.zusatz} /></TafelVorschau>;
}