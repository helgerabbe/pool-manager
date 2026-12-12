import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Loader2, Clock, RefreshCw, ChevronRight, Eye, LayoutList, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Kopfleiste from '@/components/layout/Kopfleiste';
import Schublade from '@/components/baukasten/Schublade';
import Stundenauswahl from '@/components/baukasten/Stundenauswahl';
import StundenVorschau from '@/components/baukasten/StundenVorschau';
import Weiterbearbeiten from '@/components/baukasten/Weiterbearbeiten';
import { lerngruppeTitel } from '@/hooks/useLerngruppen';
import { getFachFarbe } from '@/lib/fachFarben';
import useStundenbaukasten from '@/hooks/useStundenbaukasten';
import { neuerBaustein, summeMinuten, ueberfuehren, kiStunde, amEinschubTeilen, einfuegen, neuePhase, vorschlaegeEinordnen, istOffen } from '@/lib/stundenbaukasten';
import { mitKategorie, folienAusRezept } from '@/lib/bausteinKatalog';
import { istBefuellbar } from '@/lib/befuellbareStandardfolien';
import useBausteinKatalog from '@/hooks/useBausteinKatalog';
import { ablaufAusPlanung } from '@/lib/regieFolien';
import UebungWerkstatt from '@/components/uebung/UebungWerkstatt';
import { base44 } from '@/api/base44Client';
import { vorschlagen, mitVorlage, standardstunde, fuellen } from '@/lib/kiBaukasten';
import { stundeVerstehen } from '@/lib/kiAssistent';
import { situation as situationVon, begruessung, lageAusWissen } from '@/lib/planungssituationen';
import { NEUE_STUNDE } from '@/lib/stundeOeffnen';
import SituationsWahl, { SituationsSchild } from '@/components/baukasten/assistent/SituationsWahl';
import AblaufZeitleiste from '@/components/baukasten/AblaufZeitleiste';
import Bibliothek from '@/components/baukasten/Bibliothek';
import Folienfenster from '@/components/baukasten/folien/Folienfenster';
import FundamentPanel from '@/components/baukasten/FundamentPanel';
import SchwebenderAssistent from '@/components/baukasten/assistent/SchwebenderAssistent';
import StundenAssistent from '@/components/baukasten/assistent/StundenAssistent';
import KartenAssistent from '@/components/baukasten/assistent/KartenAssistent';
import VorschlagsBereich from '@/components/baukasten/VorschlagsBereich';
import EditorPanel from '@/components/baukasten/EditorPanel';
import AltinhalteHinweis from '@/components/baukasten/AltinhalteHinweis';
import UnterrichtStartenButton from '@/components/baukasten/UnterrichtStartenButton';
import StundenTitelFeld from '@/components/baukasten/StundenTitelFeld';
import { REITER } from '@/components/baukasten/wissen/WissensLeiste';

// Schubladen der Kopfleiste (Konzept „Benutzeroberfläche“): Fundament, Fachinhalt, Materialien, Lerngruppe, Einheit.
const SCHUBLADEN = REITER.filter((r) => r.k !== 'bau');
import WissensBereich from '@/components/baukasten/wissen/WissensBereich';
import useEinheitWissen from '@/hooks/useEinheitWissen';

/** Stundenbaukasten: Fundament + Arbeitsfläche aus Phasen-Containern mit Bausteinen; Bibliothek links (2026-12-09). */
export default function StundenbauAssistent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { stunde, bk, einheitTitel, aendern, stundeSetzen } = useStundenbaukasten(id);
  const [fundOffen, setFundOffen] = React.useState(false);
  const [detail, setDetail] = React.useState(null);
  const [laedt, setLaedt] = React.useState(false);
  const [ersetzen, setErsetzen] = React.useState(false);
  const bereich = 'bau'; // Die Arbeitsfläche ist immer da; alles andere öffnet eine Schublade.
  const [schublade, setSchublade] = React.useState(null); // 'fach' | 'mat' | 'lg' | 'bisher'
  const [vorschau, setVorschau] = React.useState(false);
  const [breit, setBreit] = React.useState(false);
  const [arbeiten, setArbeiten] = React.useState([]);
  const [werkstatt, setWerkstatt] = React.useState(null); // { bid, art } – Übungswerkstatt (Etappe 5)
  const [uebungStand, setUebungStand] = React.useState(0);
  const [gross, setGross] = React.useState(null); // { bid, folie } – Folienfenster (Etappe 7)
  // Schwebender Assistent (Etappe 6): offen/groß und Fokus (Stunde, Phase; Karte/Folie folgt der offenen Karte).
  const [assistent, setAssistent] = React.useState({ offen: false, gross: false });
  const [fokus, setFokus] = React.useState({ ebene: 'stunde' });
  // Escape schließt die Schublade (die Großansicht und Fenster kümmern sich selbst darum).
  React.useEffect(() => {
    const taste = (e) => {
      if (e.key !== 'Escape' || gross || werkstatt || schublade || vorschau) return;
      // Was zuletzt darüberliegt, schließt zuerst: der Assistent vor der Karten-Schublade.
      if (assistent.offen) { setAssistent((a) => ({ ...a, offen: false })); return; }
      setDetail(null); setBreit(false); setFokus({ ebene: 'stunde' });
    };
    window.addEventListener('keydown', taste);
    return () => window.removeEventListener('keydown', taste);
  }, [gross, werkstatt, schublade, vorschau, assistent.offen]);
  const wissen = useEinheitWissen(stunde?.unterrichtseinheit_id);
  const { liste: katalog, finde } = useBausteinKatalog();
  if (!stunde) return <div className="flex h-full items-center justify-center"><Loader2 className="h-6 w-6 animate-spin" /></div>;

  const kopf = { einheit: stunde.fach, thema: einheitTitel };
  // Was die App zur Einheit schon weiß (Tagebuch, Material, Verlauf) – für die Planungssituationen (Etappe 8).
  const lage = lageAusWissen(wissen.data);
  const fachFarbe = getFachFarbe(stunde.fach);
  const bausteine = bk.bausteine || [];
  const mitLaden = async (fn) => { setLaedt(true); try { return await fn(); } catch { toast.error('Der Assistent hat nicht geantwortet. Bitte noch einmal versuchen.'); } finally { setLaedt(false); } };
  // Immer gegen den neuesten Stand rechnen, damit parallel laufende Änderungen einander nicht überschreiben.
  const setzeBaustein = (b) => aendern((akt) => ({ bausteine: (akt.bausteine || []).map((x) => (x.id === b.id ? b : x)) }));
  const phasenfolge = bk.phasenfolge || [];
  const ablegen = (neue, zielPhaseId) => {
    const { patch, meldung } = einfuegen(bk, neue, zielPhaseId);
    aendern(patch);
    if (meldung) toast.info(meldung);
  };
  const hinzu = async (art, daten, zielPhaseId) => ablegen(amEinschubTeilen(await mitVorlage(neuerBaustein(art, daten), stunde.fach)), zielPhaseId);
  // Neue Karte einer Kategorie (uk = Unterkategorie aus dem Bausteinkatalog oder null); legt deren Folien gleich an.
  const kategorieHinzu = (kategorie, uk, zielPhaseId) => ablegen([mitKategorie(neuerBaustein('inhalt'), kategorie, uk)], zielPhaseId);
  const phaseHinzu = (name) => aendern({ phasenfolge: [...phasenfolge, neuePhase(name)] });
  const kategorieSetzen = (b, { kategorie, unterkategorie }) => {
    const uk = unterkategorie ? finde(kategorie, unterkategorie) : null;
    const anlegen = !uk?.folien?.length || !(b.folien || []).length
      || window.confirm(`Die ${uk.folien.length === 1 ? 'passende Folie' : `${uk.folien.length} passenden Folien`} für „${uk.name}“ hinten an die Karte anhängen?`);
    setzeBaustein(mitKategorie(b, kategorie, uk, anlegen));
  };
  const zustandSetzen = (b, zustand) => setzeBaustein({ ...b, zustand });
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
  // opts.ganz = der Wunsch beschreibt die ganze Stunde; die Planungssituation gibt die Art der Planung vor.
  const vorschlag = (wunsch, opts = {}) => mitLaden(async () => {
    setErsetzen(!wunsch && !bausteine.length ? false : !wunsch);
    const s = situationVon(bk.situation);
    const v = await vorschlagen(stunde, bk, wunsch, katalog, { bau: s?.bau, ganz: !!opts.ganz, lage });
    await aendern({ vorschlaege: v });
    return v.length;
  });
  // Vorschläge tragen ihren Phasennamen; beim Übernehmen landen sie in gleichnamigen (oder neuen) Phasen.
  const entscheiden = (vid, ja) => aendern((akt) => {
    const v = akt.vorschlaege.find((x) => x.id === vid);
    return { vorschlaege: akt.vorschlaege.filter((x) => x.id !== vid), ...(ja && v ? vorschlaegeEinordnen(akt, [v]) : {}) };
  });
  const alle = (ja) => aendern((akt) => ({ vorschlaege: [], ...(ja ? vorschlaegeEinordnen(akt, akt.vorschlaege, ersetzen) : {}) }));
  const mitStandardstunde = () => aendern((akt) => vorschlaegeEinordnen(akt, standardstunde(finde), true));
  // Karte öffnen = Fokus auf die Karte (mit Folien: auf die gezeigte Folie). „Ausarbeiten“ öffnet zusätzlich den
  // Assistenten, denn dort stellt die Werkstatt ihre Rückfragen (die Lehrkraft hat ihn damit gerufen).
  const karteOeffnen = (bid, folie = 0, ausarbeiten = false) => {
    const b = bausteine.find((x) => x.id === bid);
    setDetail({ id: bid, folie, ausarbeiten });
    setFokus({ ebene: (b?.folien || []).length && !ausarbeiten ? 'folie' : 'karte' });
  };
  const karteSchliessen = () => { setDetail(null); setBreit(false); setFokus({ ebene: 'stunde' }); };
  const ausarbeitenOeffnen = (bid) => { karteOeffnen(bid, 0, true); setAssistent((a) => ({ ...a, offen: true })); };
  // Arbeitsauftrag „Danach: vergleichen“ legt gleich hinter der Karte eine Gesprächskarte an (einmal je Karte).
  const danachKarte = (b, art) => {
    if (art !== 'vergleichen') return;
    aendern((akt) => {
      const liste = akt.bausteine || [];
      const quelle = liste.find((x) => x.id === b.id);
      if (!quelle || (quelle.danach_id && liste.some((x) => x.id === quelle.danach_id))) return {};
      const neu = { ...mitKategorie(neuerBaustein('inhalt', { beschreibung: `Ergebnisse von „${b.titel || 'der Arbeitsphase'}“ vergleichen.`, minuten: 5 }), 'gespraech', finde('gespraech', 'unterrichtsgespraech'), false),
        titel: 'Ergebnisse vergleichen', titel_auto: false, zustand: 'geplant', phase_id: quelle.phase_id };
      const l = [...liste];
      l.splice(liste.indexOf(quelle) + 1, 0, neu);
      return { bausteine: l.map((x) => (x.id === b.id ? { ...x, danach: 'vergleichen', danach_id: neu.id } : x)) };
    });
    toast.info('Hinter der Karte liegt jetzt „Ergebnisse vergleichen“.');
  };
  // Hausaufgabe aus der Foto-Auswertung: vorhandene Hausaufgaben-Karte füllen, sonst eine am Ende der Stunde anlegen.
  const hausaufgabe = (text) => {
    aendern((akt) => {
      const liste = akt.bausteine || [];
      const uk = finde('beenden', 'hausaufgabe');
      const fuellen2 = (karte) => {
        let folien = (karte.folien || []).length ? karte.folien : folienAusRezept(uk?.folien || ['ci:aufgabenerklaerung']);
        if (!folien.some(istBefuellbar)) folien = [...folienAusRezept(['ci:aufgabenerklaerung']), ...folien];
        const j = folien.findIndex(istBefuellbar);
        // Beschreibung mitziehen, solange sie nur den alten Folientext wiederholt (nicht von Hand geändert).
        const alt = folien[j]?.inhalt || '';
        const beschreibung = !karte.beschreibung || karte.beschreibung === alt ? text : karte.beschreibung;
        return { ...karte, beschreibung, folien: folien.map((f, k) => (k === j ? { ...f, inhalt: text } : f)) };
      };
      const ha = liste.find((x) => x.kategorie === 'beenden' && x.unterkategorie === 'hausaufgabe');
      if (ha) return { bausteine: liste.map((x) => (x.id === ha.id ? fuellen2(x) : x)) };
      const pf = akt.phasenfolge || [];
      const neu = fuellen2({ ...mitKategorie(neuerBaustein('inhalt', { minuten: 2 }), 'beenden', uk, false), titel: 'Hausaufgabe', titel_auto: false, zustand: 'geplant', phase_id: pf[pf.length - 1]?.id });
      return { bausteine: [...liste, neu] };
    });
  };
  // „Alles ausarbeiten“: alle geplanten, noch nicht ausgearbeiteten Karten nacheinander, ohne Rückfragen.
  const offeneKarten = bausteine.filter((b) => istOffen(b) && !b.ausgearbeitet);
  // Karten ausarbeiten (liste = Karten, kontext = Baukasten als KI-Kontext); parallel = alle zugleich (Schnellstunde).
  const ausarbeitenListe = async (liste, kontext = bk, parallel = false) => {
    setArbeiten(liste.map((b) => b.id));
    let fehler = 0;
    const eine = async (b) => {
      try {
        const uk = b.unterkategorie ? finde(b.kategorie, b.unterkategorie) : null;
        const neu = await fuellen(stunde, kontext, b, uk);
        await aendern((akt) => ({ bausteine: (akt.bausteine || []).map((x) => (x.id === b.id ? { ...x, folien: neu.folien, vorlage: false, ausgearbeitet: true } : x)) }));
      } catch { fehler += 1; }
      setArbeiten((l) => l.filter((x) => x !== b.id));
    };
    if (parallel) await Promise.all(liste.map(eine));
    else for (const b of liste) await eine(b); // eslint-disable-line no-await-in-loop
    return fehler;
  };
  const allesAusarbeiten = async () => {
    if (!offeneKarten.length) return;
    setLaedt(true);
    const fehler = await ausarbeitenListe(offeneKarten);
    setLaedt(false);
    if (fehler) toast.error(`${fehler} Karte(n) konnten nicht ausgearbeitet werden. Bitte einzeln noch einmal versuchen.`);
    else toast.success('Alle Karten sind ausgearbeitet. Bitte prüfe sie und setze sie dann auf „fertig“.');
  };
  // Planungssituation (Etappe 8): wählen = Verhalten des Assistenten einstellen; er sagt, was er jetzt braucht.
  const sagen = (eintraege) => aendern((akt) => ({ gespraech: [...(akt.gespraech || []), ...eintraege].slice(-30) }));
  const situationWaehlen = async (k, gruessen = true) => {
    const text = gruessen ? begruessung(k, lage) : '';
    await aendern((akt) => ({ situation: k, ...(text ? { gespraech: [...(akt.gespraech || []), { role: 'assistant', content: text }].slice(-30) } : {}) }));
    if (k === 'selbst') setAssistent((a) => ({ ...a, offen: false }));
    else { setFokus({ ebene: 'stunde' }); setAssistent((a) => ({ ...a, offen: true })); }
  };
  // Schnell für morgen: ein, zwei Sätze → Thema und Ziel → Ablauf → alle Karten ausgearbeitet, ohne Rückfragen.
  const schnellBauen = async (text, schonGemerkt = false) => {
    setLaedt(true);
    try {
      if (!schonGemerkt) await sagen([{ role: 'user', content: text }]);
      const v = await stundeVerstehen({ stunde, einheit: einheitTitel, text, lage });
      const fundament = { ...bk.fundament, thema: v.thema || bk.fundament?.thema || '', ziel: v.ziel || bk.fundament?.ziel || '' };
      await aendern({ fundament });
      if (v.titel && (!stunde.arbeitstitel || stunde.arbeitstitel === NEUE_STUNDE)) stundeSetzen({ arbeitstitel: v.titel });
      // Hat der Assistent schon gesagt, wie er es verstanden hat (Situation aus freiem Text erkannt), nur noch die Dauer.
      await sagen([{ role: 'assistant', content: schonGemerkt ? 'Das dauert etwa eine Minute.' : `${v.verstanden || 'Ich baue dir jetzt eine einfache Stunde.'} Das dauert etwa eine Minute.` }]);
      const kontext = { ...bk, fundament };
      const karten = await vorschlagen(stunde, kontext, text, katalog, { bau: situationVon('schnell').bau, ganz: true, lage });
      if (!karten.length) throw new Error('leer');
      await aendern((akt) => vorschlaegeEinordnen(akt, karten, true));
      const fehler = await ausarbeitenListe(karten, { ...kontext, bausteine: karten }, true);
      await sagen([{ role: 'assistant', content: fehler
        ? `Die Stunde steht mit ${karten.length} Karten, aber ${fehler} konnte ich nicht ausarbeiten. Öffne sie und probier dort „Ausarbeiten“ noch einmal.`
        : `Fertig: ${karten.length} Karten mit Folien. Klick oben auf „Vorschau“, um sie durchzugehen. Willst du etwas anders haben, sag es mir einfach.` }]);
    } catch {
      toast.error('Der Assistent hat nicht geantwortet. Bitte noch einmal versuchen.');
    } finally { setLaedt(false); }
  };
  const offenB = bausteine.find((b) => b.id === detail?.id);
  const grossB = bausteine.find((b) => b.id === gross?.bid);
  // Fokus und Pfad des Assistenten (Konzept „Der Assistent“: Stunde › Einstieg › Karte „Im Buch“ › Folie 2).
  const ebene = ['karte', 'folie'].includes(fokus.ebene) && !offenB ? 'stunde' : fokus.ebene;
  const fokusPhase = ebene === 'phase' ? phasenfolge.find((p) => p.id === fokus.pid) : offenB ? phasenfolge.find((p) => p.id === offenB.phase_id) : null;
  const folieNr = Math.min(detail?.folie || 0, Math.max((offenB?.folien || []).length - 1, 0));
  const pfad = [
    { label: 'Stunde', titel: 'Gespräch über die ganze Stunde', aktiv: ebene === 'stunde', onClick: () => setFokus({ ebene: 'stunde' }) },
    ...(fokusPhase && ebene !== 'stunde' ? [{ label: fokusPhase.name || 'Phase', titel: 'Gespräch über diese Phase', aktiv: ebene === 'phase', onClick: () => setFokus({ ebene: 'phase', pid: fokusPhase.id }) }] : []),
    ...(offenB && ['karte', 'folie'].includes(ebene) ? [{ label: `Karte „${offenB.titel || 'ohne Titel'}“`, titel: 'Neue Folien für diese Karte', aktiv: ebene === 'karte', onClick: () => setFokus({ ebene: 'karte' }) }] : []),
    ...(offenB && ebene === 'folie' && (offenB.folien || []).length ? [{ label: `Folie ${folieNr + 1}`, aktiv: true }] : []),
  ];
  const kartenBreite = breit ? 'min(72vw,1100px)' : 'min(36rem,90vw)';
  const schale = {
    offen: assistent.offen, gross: assistent.gross, pfad,
    rechts: offenB ? `calc(${kartenBreite} + 1rem)` : '1rem',
    onOeffnen: () => setAssistent((a) => ({ ...a, offen: true })),
    onSchliessen: () => setAssistent((a) => ({ ...a, offen: false })),
    onGross: () => setAssistent((a) => ({ ...a, gross: !a.gross })),
  };
  const aufStunde = (e) => { if (e.target === e.currentTarget) setFokus({ ebene: 'stunde' }); };

  return (
    <div className="relative flex h-full overflow-hidden">
      {/* Nur die Bibliothek macht die Arbeitsfläche schmaler (Konzept „Benutzeroberfläche“). */}
      {bereich === 'bau' && (
        <Bibliothek fundament={bk.fundament} onHinzu={hinzu} onKategorieHinzu={(k, uk) => kategorieHinzu(k, uk)} onPhaseHinzu={phaseHinzu} />
      )}
      <main className="min-w-0 flex-1 overflow-y-auto" onClick={aufStunde}>
        {/* Eine Kopfleiste (Konzept „Benutzeroberfläche“): Pfad mit Stundenauswahl, Schubladen-Knöpfe, Dauer, Vorschau, Start. */}
        <Kopfleiste>
          <span className="h-6 w-1.5 shrink-0 rounded-full" style={{ background: fachFarbe }} title={stunde.fach} />
          <div className="flex min-w-0 flex-1 items-center gap-1 text-sm">
            <Link to="/" className="hidden shrink-0 truncate text-muted-foreground hover:text-foreground lg:inline" title="Zu Mein Unterricht">{wissen.data?.lerngruppe ? lerngruppeTitel(wissen.data.lerngruppe) : stunde.fach}</Link>
            <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 text-muted-foreground lg:inline" />
            {einheitTitel && <><span className="hidden min-w-0 max-w-[12rem] shrink truncate text-muted-foreground md:inline" title={einheitTitel}>{einheitTitel}</span><ChevronRight className="hidden h-3.5 w-3.5 shrink-0 text-muted-foreground md:inline" /></>}
            <div className="min-w-[7rem] max-w-[20rem] shrink"><StundenTitelFeld stunde={stunde} /></div>
            <Stundenauswahl stunde={stunde} einheit={wissen.data?.einheit} />
          </div>
          <div className="flex shrink-0 items-center gap-0.5">
            {SCHUBLADEN.map(({ k, l, icon: I }) => (
              <button key={k} onClick={() => (k === 'fundament' ? setFundOffen(true) : setSchublade(k))} title={l}
                className={`flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium transition hover:bg-muted ${schublade === k || (k === 'fundament' && fundOffen) ? 'bg-muted text-foreground' : 'text-muted-foreground'}`}>
                <I className="h-4 w-4" /><span className="hidden xl:inline">{l}</span>
              </button>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border bg-card px-2.5 py-1 text-xs text-muted-foreground" title="Grober Richtwert aus den Bausteinen"><Clock className="h-3 w-3" /> ca. {summeMinuten(bausteine)} Min.</span>
            <Button size="sm" variant="outline" onClick={() => setVorschau(true)} className="gap-1.5" title="Alle Folien durchklicken, Tafel und Schülergerät nebeneinander"><Eye className="h-4 w-4" />Vorschau</Button>
            <UnterrichtStartenButton stunde={stunde} />
          </div>
        </Kopfleiste>
        <div className="mx-auto max-w-6xl space-y-5 px-8 pb-24 pt-6" onClick={aufStunde}>
          {(
            <>
              {!bausteine.length && <Weiterbearbeiten stunde={stunde} />}
              {/* Etappe 8: Auf einer leeren Stunde fragt der Assistent zuerst, was die Lehrkraft braucht. */}
              {!bausteine.length && !(bk.vorschlaege || []).length && !bk.situation && !laedt && <SituationsWahl onWahl={situationWaehlen} />}
              {!bausteine.length && !(bk.vorschlaege || []).length && bk.situation && (
                <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-dashed p-4">
                  <SituationsSchild k={bk.situation} onAendern={() => aendern({ situation: null })} />
                  <span className="mr-2 text-sm text-muted-foreground">Eine leere Stunde.</span>
                  {laedt && <span className="flex items-center gap-1.5 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> Der Assistent baut die Stunde …</span>}
                  <Button size="sm" disabled={laedt} onClick={mitStandardstunde} title="Einstieg, Erklären, Übung, Vergleichen, Hausaufgabe als geplante Karten"><LayoutList className="h-4 w-4" /> Mit der Standardstunde beginnen</Button>
                  <Button size="sm" variant="outline" onClick={() => { setFokus({ ebene: 'stunde' }); setAssistent((a) => ({ ...a, offen: true })); }}><Sparkles className="h-4 w-4" /> Assistent öffnen</Button>
                  <span className="text-xs text-muted-foreground">oder links eine Karte aus der Bibliothek wählen</span>
                </div>
              )}
              <VorschlagsBereich vorschlaege={bk.vorschlaege} kopf={kopf} onEntscheiden={entscheiden} onAlle={alle} ersetzen={ersetzen} onErsetzen={setErsetzen} />
              <AltinhalteHinweis offen={bk.offen}
                onUebernehmen={(i) => aendern({ bausteine: [...bausteine, neuerBaustein('inhalt', { titel: bk.offen[i].titel, folien: bk.offen[i].folien })], offen: bk.offen.filter((_, j) => j !== i) })}
                onVerwerfen={(i) => aendern({ offen: bk.offen.filter((_, j) => j !== i) })} />
              <AblaufZeitleiste phasenfolge={phasenfolge} bausteine={bausteine} kopf={kopf} onPatch={aendern} aktivId={offenB?.id}
                fokusPhaseId={assistent.offen && ebene === 'phase' ? fokus.pid : null} onPhaseFokus={(pid) => setFokus({ ebene: 'phase', pid })}
                onLeerHinzu={(pid) => kategorieHinzu('frei', null, pid)} onKategorie={kategorieSetzen} onZustand={zustandSetzen}
                onAusarbeiten={ausarbeitenOeffnen} arbeiten={arbeiten}
                onOeffnen={(bid, folie) => karteOeffnen(bid, folie || 0)} onAnsehen={(bid, folie) => setGross({ bid, folie })} onEntfernen={entfernen}
                onFolieHinzu={(b, f) => setzeBaustein({ ...b, folien: [...b.folien, f] })}
                onFolien={(b, folien) => setzeBaustein({ ...b, folien })}
                onBearbeiten={(b, i) => setGross({ bid: b.id, folie: i })} onTitel={(b, titel, zeit) => setzeBaustein(zeit ? { ...b, ...zeit } : { ...b, titel, titel_auto: false })} />
              {stunde.planer_stand?.entwurf?.phasen?.length > 0 && (
                <button onClick={() => window.confirm('Ablauf und Fundament aus der Planung neu übernehmen? Der jetzige Ablauf wird ersetzt.') && aendern({ ...ueberfuehren(stunde), phasenfolge: undefined })}
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"><RefreshCw className="h-3 w-3" /> Aus der Planung neu übernehmen</button>
              )}
            </>
          )}
        </div>
      </main>
      {offenB && bereich === 'bau' && <div className="absolute inset-0 z-20 bg-black/25 animate-in fade-in duration-200" onClick={karteSchliessen} />}
      {/* Folienfenster: Klick auf eine Folie (Konzept „Folien“); speichert die Folien der Karte als Ganzes. */}
      {grossB && (
        <Folienfenster key={grossB.id} b={grossB} start={gross.folie || 0} kopf={kopf} stundeId={stunde.id} onSchliessen={() => setGross(null)}
          onSpeichern={(folien) => aendern((akt) => ({ bausteine: (akt.bausteine || []).map((x) => (x.id === grossB.id ? { ...x, folien } : x)) }))}
          onKarte={(i) => { setGross(null); karteOeffnen(grossB.id, i); }} />
      )}
      {offenB && bereich === 'bau' && (
        <EditorPanel b={offenB} kopf={kopf} stundeKi={kiStunde(stunde, bk)} nr={folieNr} onNr={(n) => setDetail((d) => ({ ...d, folie: n }))} breit={breit} onBreit={() => setBreit(!breit)}
          onAssistent={() => { setFokus({ ebene: (offenB.folien || []).length ? 'folie' : 'karte' }); setAssistent((a) => ({ ...a, offen: true })); }}
          onAusarbeiten={() => ausarbeitenOeffnen(offenB.id)}
          onAendern={setzeBaustein} onKategorie={(w) => kategorieSetzen(offenB, w)} onDanach={danachKarte} onHausaufgabe={hausaufgabe} planung={ablaufAusPlanung(bk)}
          onUebung={(karte, art) => setWerkstatt({ bid: karte.id, art })} uebungStand={uebungStand}
          onSchliessen={karteSchliessen} onDesign={(i) => setGross({ bid: offenB.id, folie: i })} />
      )}
      {werkstatt && (() => {
        const karte = bausteine.find((x) => x.id === werkstatt.bid);
        if (!karte) return null;
        const auftrag = (karte.folien || []).find(istBefuellbar)?.inhalt;
        const kontext = { fach: stunde.fach, jahrgang: stunde.jahrgangsstufe, einheit: einheitTitel, stunde: stunde.arbeitstitel || stunde.titel, thema: bk.fundament?.thema, ziel: bk.fundament?.ziel,
          karte: [karte.titel, karte.beschreibung, auftrag].filter(Boolean).join(' – '), quelle: karte.quelle };
        // Die Karte verweist nur auf die Übung (Konzept „Wo Übungen leben“).
        const verknuepfen = (u) => {
          aendern((akt) => ({ bausteine: (akt.bausteine || []).map((x) => (x.id === karte.id ? { ...x, uebung_id: u.id, uebung_titel: u.titel, geraet: 'geraet' } : x)) }));
          if (!(u.verwendet_in || []).includes(stunde.id)) base44.entities.Uebung.update(u.id, { verwendet_in: [...(u.verwendet_in || []), stunde.id] }).catch(() => {});
          setUebungStand((n) => n + 1);
        };
        return <UebungWerkstatt uebungId={karte.uebung_id} kontext={kontext} vorgabe={{ art: werkstatt.art, wunsch: auftrag || karte.beschreibung || '' }} stundeId={stunde.id}
          onUebernehmen={verknuepfen} onSchliessen={() => { setWerkstatt(null); setUebungStand((n) => n + 1); }} />;
      })()}
      {schublade && (
        <Schublade titel={SCHUBLADEN.find((r) => r.k === schublade)?.l} untertitel={SCHUBLADEN.find((r) => r.k === schublade)?.sub} onSchliessen={() => setSchublade(null)}>
          <WissensBereich bereich={schublade} wissen={wissen} fundament={bk.fundament} onFundament={() => { setSchublade(null); setFundOffen(true); }} inSchublade />
        </Schublade>
      )}
      {vorschau && <StundenVorschau bausteine={bausteine} phasenfolge={phasenfolge} kopf={kopf} onSchliessen={() => setVorschau(false)} />}
      {/* Der schwebende Assistent: geschlossen nur der Knopf; offen je nach Fokus Karte/Folie oder Stunde/Phase. */}
      {!assistent.offen ? <SchwebenderAssistent {...schale} />
        : offenB && ['karte', 'folie'].includes(ebene) ? (
          <KartenAssistent key={offenB.id} schale={schale} b={offenB} finde={finde} stunde={stunde} bk={bk} stundeKi={kiStunde(stunde, bk)}
            nr={folieNr} setNr={(n) => setDetail((d) => ({ ...d, folie: n }))} ebene={ebene} ausarbeiten={!!detail?.ausarbeiten}
            onAendern={setzeBaustein} onEbene={(e) => setFokus({ ebene: e })} />
        ) : (
          <StundenAssistent schale={schale} stunde={stunde} bk={bk} fokus={ebene === 'phase' ? fokus : { ebene: 'stunde' }} aendern={aendern} laedt={laedt} lage={lage}
            offeneKarten={offeneKarten.length} onVorschlag={vorschlag} onStandardstunde={mitStandardstunde} onAllesAusarbeiten={allesAusarbeiten}
            onSituation={situationWaehlen} onSchnell={schnellBauen} />
        )}
      <FundamentPanel offen={fundOffen} onOffen={setFundOffen} fundament={bk.fundament} onAendern={(fundament) => aendern({ fundament })} />
    </div>
  );
}