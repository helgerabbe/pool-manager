import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Loader2, ArrowLeft, Clock, RefreshCw } from 'lucide-react';
import useStundenbaukasten from '@/hooks/useStundenbaukasten';
import { neuerBaustein, summeMinuten, ueberfuehren, kiStunde, alsPhase, amEinschubTeilen, einfuegen, neuePhase, BAUSTEIN_TYPEN } from '@/lib/stundenbaukasten';
import { vorschlagen, fuellen, mitVorlage } from '@/lib/kiBaukasten';
import { folieAusWunsch } from '@/lib/kiStundenbau';
import AblaufZeitleiste from '@/components/baukasten/AblaufZeitleiste';
import BausteinPalette from '@/components/baukasten/BausteinPalette';
import FundamentPanel from '@/components/baukasten/FundamentPanel';
import AssistentLeiste from '@/components/baukasten/AssistentLeiste';
import VorschlagsBereich from '@/components/baukasten/VorschlagsBereich';
import BausteinDetail from '@/components/baukasten/BausteinDetail';
import AltinhalteHinweis from '@/components/baukasten/AltinhalteHinweis';
import FolienDesignerDialog from '@/components/baukasten/FolienDesignerDialog';
import UnterrichtStartenButton from '@/components/baukasten/UnterrichtStartenButton';
import StundenTitelFeld from '@/components/baukasten/StundenTitelFeld';
import WissensLeiste from '@/components/baukasten/wissen/WissensLeiste';
import WissensBereich from '@/components/baukasten/wissen/WissensBereich';
import useEinheitWissen from '@/hooks/useEinheitWissen';

/** Stundenbaukasten: Fundament + Arbeitsfläche aus Phasen-Containern mit Bausteinen; Bibliothek links (2026-12-09). */
export default function StundenbauAssistent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { stunde, bk, einheitTitel, aendern } = useStundenbaukasten(id);
  const [fundOffen, setFundOffen] = React.useState(false);
  const [detail, setDetail] = React.useState(null);
  const [laedt, setLaedt] = React.useState(false);
  const [ersetzen, setErsetzen] = React.useState(false);
  const [design, setDesign] = React.useState(null);
  const [bereich, setBereich] = React.useState('bau');
  const wissen = useEinheitWissen(stunde?.unterrichtseinheit_id);
  if (!stunde) return <div className="flex h-full items-center justify-center"><Loader2 className="h-6 w-6 animate-spin" /></div>;

  const kopf = { einheit: stunde.fach, thema: einheitTitel };
  const bausteine = bk.bausteine || [];
  const mitLaden = async (fn) => { setLaedt(true); try { await fn(); } catch { toast.error('Der Assistent hat nicht geantwortet. Bitte noch einmal versuchen.'); } finally { setLaedt(false); } };
  const setzeBaustein = (b) => aendern({ bausteine: bausteine.map((x) => (x.id === b.id ? b : x)) });
  const phasenfolge = bk.phasenfolge || [];
  const ablegen = (neue, zielPhaseId) => {
    const { patch, meldung } = einfuegen(bk, neue, zielPhaseId);
    aendern(patch);
    if (meldung) toast.info(meldung);
  };
  const hinzu = async (art, daten, zielPhaseId) => ablegen(amEinschubTeilen(await mitVorlage(neuerBaustein(art, daten), stunde.fach)), zielPhaseId);
  const typHinzu = (typ, zielPhaseId) => ablegen([neuerBaustein(typ === 'bearbeiten' ? 'uebung' : 'inhalt', { typ, titel: typ === 'leer' ? '' : BAUSTEIN_TYPEN[typ].label })], zielPhaseId);
  const phaseHinzu = (name) => aendern({ phasenfolge: [...phasenfolge, neuePhase(name)] });
  const typSetzen = (b, typ) => setzeBaustein({ ...b, typ, art: typ === 'bearbeiten' ? 'uebung' : b.art === 'uebung' ? 'inhalt' : b.art });
  const entfernen = (bid) => {
    const b = bausteine.find((x) => x.id === bid);
    const teile = b?.methode_gruppe ? bausteine.filter((x) => x.methode_gruppe === b.methode_gruppe) : [];
    if (teile.length > 1) {
      const alle = window.confirm(`„${b.titel}“ gehört zur Methode „${b.methode}“, die aus ${teile.length} Teilen besteht.\n\nOK = ganze Methode entfernen\nAbbrechen = nur diesen Teil entfernen`);
      aendern({ bausteine: bausteine.filter((x) => (alle ? x.methode_gruppe !== b.methode_gruppe : x.id !== bid)) });
      return;
    }
    aendern({ bausteine: bausteine.filter((x) => x.id !== bid) });
  };
  const zurueck = () => (detail ? setDetail(null) : navigate(-1));
  const vorschlag = (wunsch) => mitLaden(async () => { setErsetzen(!wunsch && !bausteine.length ? false : !wunsch); await aendern({ vorschlaege: await vorschlagen(stunde, bk, wunsch) }); });
  const entscheiden = (vid, ja) => {
    const v = bk.vorschlaege.find((x) => x.id === vid);
    aendern({ vorschlaege: bk.vorschlaege.filter((x) => x.id !== vid), ...(ja ? { bausteine: [...bausteine, v] } : {}) });
  };
  const alle = (ja) => aendern({ vorschlaege: [], ...(ja ? { bausteine: ersetzen ? bk.vorschlaege : [...bausteine, ...bk.vorschlaege] } : {}) });
  const offenB = bausteine.find((b) => b.id === detail?.id);
  const designB = bausteine.find((b) => b.id === design?.bid);

  return (
    <div className="flex h-full">
      {!offenB && bereich === 'bau' && (
        <aside className="w-64 shrink-0 overflow-y-auto border-r bg-card/50 p-4">
          <p className="mb-3 font-display font-bold">Bibliothek</p>
          <BausteinPalette fundament={bk.fundament} onHinzu={hinzu} onTypHinzu={typHinzu} onPhaseHinzu={phaseHinzu} />
        </aside>
      )}
      <main className="min-w-0 flex-1 overflow-y-auto">
        <header className="sticky top-0 z-10 flex flex-wrap items-center gap-3 border-b bg-background/90 px-8 py-4 backdrop-blur">
          <button onClick={zurueck} className="text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /></button>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">Stundenbau · {stunde.fach}</p>
            <StundenTitelFeld stunde={stunde} />
            {bk.fundament.thema && bk.fundament.thema !== stunde.arbeitstitel && <p className="truncate text-xs text-muted-foreground" title={bk.fundament.thema}>{bk.fundament.thema}</p>}
          </div>
          <span className="ml-auto flex items-center gap-1 rounded-full border bg-card px-3 py-1 text-xs text-muted-foreground" title="Grober Richtwert aus den Bausteinen">
            <Clock className="h-3 w-3" /> geschätzt ca. {summeMinuten(bausteine)} Min.
          </span>
          <UnterrichtStartenButton stunde={stunde} />
          <div className="w-full"><WissensLeiste aktiv={bereich} onAktiv={(k) => { setBereich(k); setDetail(null); }}
            zahlen={wissen.data ? { bisher: wissen.data.tagebuch.length, fach: wissen.data.quellen.length } : {}} /></div>
        </header>
        <div className="mx-auto max-w-6xl space-y-5 px-8 py-6">
          {bereich !== 'bau' ? (
            <WissensBereich bereich={bereich} wissen={wissen} fundament={bk.fundament} onFundament={() => setFundOffen(true)} onZurueck={() => setBereich('bau')} />
          ) : offenB ? (
            <BausteinDetail b={offenB} kopf={kopf} startFolie={detail.folie} laedt={laedt} onAendern={setzeBaustein} onFertig={() => setDetail(null)}
              onFuellen={() => mitLaden(async () => setzeBaustein(await fuellen(stunde, bk, offenB)))}
              onEinfuegen={async (pos, art, wunsch) => { const f = await folieAusWunsch(kiStunde(stunde, bk), alsPhase(offenB), art, wunsch, offenB.folien); const l = [...offenB.folien]; l.splice(pos, 0, f); setzeBaustein({ ...offenB, folien: l }); }} />
          ) : (
            <>
              <AssistentLeiste laedt={laedt} leer={!bausteine.length} onVorschlag={vorschlag} />
              <VorschlagsBereich vorschlaege={bk.vorschlaege} kopf={kopf} onEntscheiden={entscheiden} onAlle={alle} ersetzen={ersetzen} onErsetzen={setErsetzen} />
              <AltinhalteHinweis offen={bk.offen}
                onUebernehmen={(i) => aendern({ bausteine: [...bausteine, neuerBaustein('inhalt', { titel: bk.offen[i].titel, folien: bk.offen[i].folien })], offen: bk.offen.filter((_, j) => j !== i) })}
                onVerwerfen={(i) => aendern({ offen: bk.offen.filter((_, j) => j !== i) })} />
              <AblaufZeitleiste phasenfolge={phasenfolge} bausteine={bausteine} kopf={kopf} onPatch={aendern}
                onLeerHinzu={(pid) => typHinzu('leer', pid)} onTyp={typSetzen}
                onOeffnen={(bid, folie) => setDetail({ id: bid, folie })} onEntfernen={entfernen}
                onFolieHinzu={(b, f) => setzeBaustein({ ...b, folien: [...b.folien, f] })}
                onFolien={(b, folien) => setzeBaustein({ ...b, folien })}
                onBearbeiten={(b, i) => setDesign({ bid: b.id, i })} onTitel={(b, titel, zeit) => setzeBaustein(zeit ? { ...b, ...zeit } : { ...b, titel })} />
              {stunde.planer_stand?.entwurf?.phasen?.length > 0 && (
                <button onClick={() => window.confirm('Ablauf und Fundament aus der Planung neu übernehmen? Der jetzige Ablauf wird ersetzt.') && aendern({ ...ueberfuehren(stunde), phasenfolge: undefined })}
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"><RefreshCw className="h-3 w-3" /> Aus der Planung neu übernehmen</button>
              )}
            </>
          )}
        </div>
      </main>
      <FolienDesignerDialog folie={designB?.folien[design.i] || null} onAbbrechen={() => setDesign(null)}
        onOk={(f) => { setzeBaustein({ ...designB, folien: designB.folien.map((x, j) => (j === design.i ? f : x)) }); setDesign(null); }} />
      <FundamentPanel offen={fundOffen} onOffen={setFundOffen} fundament={bk.fundament} onAendern={(fundament) => aendern({ fundament })} />
    </div>
  );
}