import React from 'react';
import { ChevronLeft, ChevronRight, Monitor, Tablet, Undo2, Redo2, Plus, PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FolieAnzeige from '@/components/aktivitaetengalerie/foliensatz/FolieAnzeige';
import { folienName } from '@/lib/stundenbaukasten';
import { leereFolie } from '@/lib/schnellFolien';
import { FOLIE_B, FOLIE_H } from '@/lib/kiFoliensatz';
import FolienLeinwand, { useEinpassen, ElementSchicht } from './FolienLeinwand';
import Werkzeugleiste, { WERKZEUG } from './Werkzeuge';
import ElementLeiste from './ElementLeiste';
import GriffLeiste from './GriffLeiste';
import Probelauf, { kannAusprobieren } from './Probelauf';
import { GriffKontext } from '@/components/aktivitaetengalerie/foliensatz/griffe/Griffe';
import LernFunktionsFeld from '@/components/foliendesigner/LernFunktionsFeld';

const neueId = () => `e${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
const tippt = (t) => ['INPUT', 'TEXTAREA', 'SELECT'].includes(t?.tagName) || t?.isContentEditable;

/**
 * Folienfenster (Etappe 7, Konzept „Folien“): der eine Ort, an dem Folien angesehen und bearbeitet werden.
 * Ein Modus: öffnen, sehen, darin arbeiten, schließen. Arbeitet auf einer Kopie der Folien der Karte;
 * „Speichern“ übernimmt, „Abbrechen“ verwirft. Freie Folien sind voll bearbeitbar; Vorlagenfolien über ihre Griffe
 * (benannte Texte, Bild, Funktionsfelder; siehe griffe/Griffe.jsx).
 */
export default function Folienfenster({ b, start = 0, kopf, stundeId, onSpeichern, onSchliessen, onKarte }) {
  const [folien, setFolien] = React.useState(() => JSON.parse(JSON.stringify(b.folien || [])));
  const [nr, setNr] = React.useState(start);
  const [ansicht, setAnsicht] = React.useState('lehrer');
  const [gewaehlt, setGewaehlt] = React.useState(null);
  const [bearbeite, setBearbeite] = React.useState(null);
  const [geaendert, setGeaendert] = React.useState(false);
  const [griffWahl, setGriffWahl] = React.useState(null);
  const [griffe, setGriffe] = React.useState([]);
  const [probe, setProbe] = React.useState(false); // Ausprobieren: Probelauf mit Schülergerät und Tafel
  const verlauf = React.useRef([]);
  const zukunft = React.useRef([]);
  const [, zeichnen] = React.useReducer((x) => x + 1, 0);
  const stand = React.useRef(folien); stand.current = folien;

  const i = Math.min(nr, Math.max(folien.length - 1, 0));
  const f = folien[i];
  const frei = !!f && !f.vorlage;
  const schluessel = ansicht === 'schueler' && !f?.schueler_wie_tafel ? 'schueler' : 'lehrer';
  // Freie Folie: Elemente in f.lehrer/f.schueler. Vorlage: freie Ebene darüber in f.ebene[ansicht].
  const elemente = (f && (frei ? f[schluessel] : f.ebene?.[ansicht])) || [];
  const gewaehltEl = elemente.find((e) => e.id === gewaehlt);

  // Rückgängig: vor jeder Änderung (bzw. zu Beginn einer Geste) den Stand merken.
  const merke = () => { verlauf.current = [...verlauf.current.slice(-49), stand.current]; zukunft.current = []; setGeaendert(true); zeichnen(); };
  const zurueck = () => { const v = verlauf.current.pop(); if (!v) return; zukunft.current.push(stand.current); setFolien(v); setGewaehlt(null); setBearbeite(null); zeichnen(); };
  const vor = () => { const v = zukunft.current.pop(); if (!v) return; verlauf.current.push(stand.current); setFolien(v); setGewaehlt(null); zeichnen(); };
  const aendern = (fn, art) => {
    if (!art) merke(); else if (art !== 'mess') setGeaendert(true);
    setFolien((l) => l.map((x, j) => {
      if (j !== i) return x;
      if (!x.vorlage) return { ...x, [schluessel]: fn(x[schluessel] || []) };
      return { ...x, ebene: { ...(x.ebene || {}), [ansicht]: fn(x.ebene?.[ansicht] || []) } };
    }));
  };
  const folieSetzen = (patch) => { merke(); setFolien((l) => l.map((x, j) => (j === i ? { ...x, ...patch } : x))); };
  const setzeEl = (patch) => aendern((l) => l.map((x) => (x.id === gewaehlt ? { ...x, ...patch } : x)));
  const blaettern = (n) => { setProbe(false); setNr(Math.max(0, Math.min(n, folien.length - 1))); setGewaehlt(null); setBearbeite(null); setGriffWahl(null); };

  // Griffe der Vorlagenfolien: Texte in folie[name], Lage in folie.lage[ansicht][name] (still = Teil einer Geste).
  const feldSetzen = (name, wert, still) => {
    if (!still) merke(); else setGeaendert(true);
    setFolien((l) => l.map((x, j) => (j === i ? { ...x, [name]: wert } : x)));
  };
  const lageSetzen = (name, lage, mitMerken) => {
    if (mitMerken) merke(); else setGeaendert(true);
    setFolien((l) => l.map((x, j) => {
      if (j !== i) return x;
      const je = { ...(x.lage?.[ansicht] || {}) };
      if (lage) je[name] = lage; else delete je[name];
      return { ...x, lage: { ...(x.lage || {}), [ansicht]: je } };
    }));
  };
  const melde = React.useCallback((g) => {
    setGriffe((l) => (l.some((x) => x.name === g.name) ? l : [...l, g]));
    return () => setGriffe((l) => l.filter((x) => x.name !== g.name));
  }, []);
  // Griff und freies Element schließen sich aus: wer das eine wählt, hebt das andere auf.
  const griffWaehlen = (name) => { setGriffWahl(name); setGewaehlt(null); setBearbeite(null); };
  const elementWaehlen = (id) => { setGewaehlt(id); if (id) setGriffWahl(null); };
  const griffKontext = {
    gewaehlt: griffWahl, waehle: griffWaehlen, feldSetzen, lageSetzen, merke, melde,
    schicht: (faktor) => (
      <ElementSchicht elemente={elemente} faktor={faktor} gewaehlt={gewaehlt} setGewaehlt={elementWaehlen} bearbeite={bearbeite} setBearbeite={setBearbeite} aendern={aendern} merke={merke} />
    ),
  };

  const hinzu = (k, x, y) => {
    const w = WERKZEUG[k];
    if (!w || !f || (k === 'schreibflaeche' && (ansicht !== 'schueler' || (frei && f.schueler_wie_tafel)))) return;
    setGriffWahl(null);
    const el = { ...w.neu(), id: neueId() };
    el.x = Math.round(Math.max(0, Math.min((x ?? FOLIE_B / 2) - el.b / 2, FOLIE_B - el.b)));
    el.y = Math.round(Math.max(0, Math.min((y ?? FOLIE_H / 2) - el.h / 2, FOLIE_H - el.h)));
    aendern((l) => [...l, el]);
    setGewaehlt(el.id);
    if (el.typ === 'text' || el.typ === 'ueberschrift') setBearbeite(el.id);
  };
  const duplizieren = () => {
    if (!gewaehltEl) return;
    const neu = { ...gewaehltEl, id: neueId(), x: gewaehltEl.x + 20, y: gewaehltEl.y + 20 };
    aendern((l) => [...l, neu]); setGewaehlt(neu.id);
  };
  const loeschen = () => { if (!gewaehlt) return; aendern((l) => l.filter((x) => x.id !== gewaehlt)); setGewaehlt(null); setBearbeite(null); };
  const ebene = (nachVorn) => aendern((l) => { const el = l.find((x) => x.id === gewaehlt); const rest = l.filter((x) => x.id !== gewaehlt); return el ? (nachVorn ? [...rest, el] : [el, ...rest]) : l; });
  const neueFolie = () => { merke(); const neu = leereFolie(); setFolien((l) => { const k = [...l]; k.splice(i + 1, 0, neu); return k; }); setNr(i + 1); setGewaehlt(null); };

  const abbrechen = () => { if (geaendert && !window.confirm('Änderungen an den Folien verwerfen?')) return; onSchliessen(); };
  const speichern = () => { onSpeichern(folien); onSchliessen(); };

  // Tasten: Rückgängig, Löschen, Duplizieren, Pfeile (Element verschieben oder blättern), Esc.
  const tasten = React.useRef(null);
  tasten.current = (e) => {
    const strg = e.ctrlKey || e.metaKey;
    if (tippt(e.target)) return;
    if (probe) { if (e.key === 'Escape') { e.preventDefault(); setProbe(false); } return; }
    if (strg && e.key.toLowerCase() === 'z') { e.preventDefault(); if (e.shiftKey) vor(); else zurueck(); return; }
    if (strg && e.key.toLowerCase() === 'y') { e.preventDefault(); vor(); return; }
    if (strg && e.key.toLowerCase() === 'd') { e.preventDefault(); duplizieren(); return; }
    if (e.key === 'Escape') { e.preventDefault(); if (gewaehlt || griffWahl) { setGewaehlt(null); setGriffWahl(null); } else abbrechen(); return; }
    if ((e.key === 'Delete' || e.key === 'Backspace') && gewaehltEl) { e.preventDefault(); loeschen(); return; }
    const pfeil = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!pfeil) return;
    e.preventDefault();
    if (gewaehltEl) { const s = e.shiftKey ? 10 : 2; setzeEl({ x: gewaehltEl.x + pfeil[0] * s, y: gewaehltEl.y + pfeil[1] * s }); }
    else if (pfeil[0]) blaettern(i + pfeil[0]);
  };
  React.useEffect(() => {
    const t = (e) => tasten.current(e);
    window.addEventListener('keydown', t);
    return () => window.removeEventListener('keydown', t);
  }, []);

  if (!f) return null;
  return (
    <div className="fixed inset-0 z-50 flex bg-black/50 p-3 sm:p-5">
      <div className="flex min-h-0 w-full flex-col overflow-hidden rounded-2xl bg-background shadow-2xl">
        {/* Kopf */}
        <div className="flex items-center gap-3 border-b px-4 py-2.5">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs text-muted-foreground">{b.titel || 'Karte'} · Folie {i + 1} von {folien.length}</p>
            {frei ? (
              <input value={f.titel || ''} onChange={(e) => { if (!geaendert) merke(); setFolien((l) => l.map((x, j) => (j === i ? { ...x, titel: e.target.value } : x))); setGeaendert(true); }}
                placeholder="Titel der Folie" className="w-full bg-transparent font-display font-bold outline-none" />
            ) : <p className="truncate font-display font-bold">{folienName(f)}</p>}
          </div>
          <div className="flex items-center gap-1">
            <button onClick={zurueck} disabled={!verlauf.current.length} title="Rückgängig (Strg+Z)" className="rounded p-1.5 hover:bg-muted disabled:opacity-30"><Undo2 className="h-4 w-4" /></button>
            <button onClick={vor} disabled={!zukunft.current.length} title="Wiederholen (Strg+Y)" className="rounded p-1.5 hover:bg-muted disabled:opacity-30"><Redo2 className="h-4 w-4" /></button>
          </div>
          <div className="flex rounded-lg border p-0.5 text-xs">
            {[['lehrer', 'Tafel', Monitor], ['schueler', 'Schülergerät', Tablet]].map(([k, l, Icon]) => (
              <button key={k} onClick={() => { setAnsicht(k); setGewaehlt(null); setBearbeite(null); setGriffWahl(null); }} className={`flex items-center gap-1 rounded-md px-2 py-1 ${ansicht === k ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}><Icon className="h-3.5 w-3.5" />{l}</button>
            ))}
          </div>
          {frei && ansicht === 'schueler' && (
            <label className="flex items-center gap-1.5 text-xs text-muted-foreground" title="Das Schülergerät zeigt genau die Tafel">
              <input type="checkbox" checked={!!f.schueler_wie_tafel} onChange={(e) => folieSetzen({ schueler_wie_tafel: e.target.checked })} /> wie die Tafel
            </label>
          )}
          {kannAusprobieren(f, b) && !probe && (
            <Button variant="outline" size="sm" className="gap-1.5" onClick={() => { setProbe(true); setGewaehlt(null); setGriffWahl(null); setBearbeite(null); }} title="Probelauf: als Schüler etwas tun und sehen, was an der Tafel passiert">
              <PlayCircle className="h-4 w-4" /> Ausprobieren
            </Button>
          )}
          <Button variant="outline" size="sm" onClick={abbrechen}>Abbrechen</Button>
          <Button size="sm" onClick={speichern} disabled={!geaendert}>Speichern</Button>
        </div>

        {!frei && !probe && <div className="border-b px-4 py-2"><LernFunktionsFeld folie={f} onAendern={folieSetzen} /></div>}
        {/* Arbeitsbereich (oder Probelauf) */}
        {probe ? <Probelauf f={f} b={b} kopf={kopf} stundeId={stundeId} onEnde={() => setProbe(false)} /> : (
        <div className="flex min-h-0 flex-1">
          <Werkzeugleiste onNeu={(k) => hinzu(k)} schreibflaecheAktiv={ansicht === 'schueler' && !(frei && f.schueler_wie_tafel)} />
          <div className="relative min-h-0 min-w-0 flex-1 bg-muted/40 p-5">
            {frei ? (
              <FolienLeinwand elemente={elemente} folientyp={f.folientyp} gewaehlt={gewaehlt} setGewaehlt={setGewaehlt} bearbeite={bearbeite} setBearbeite={setBearbeite}
                aendern={aendern} merke={merke} onAblegen={hinzu} />
            ) : (
              <GriffKontext.Provider value={griffKontext}>
                <div className="h-full w-full" onPointerDown={() => { setGriffWahl(null); setGewaehlt(null); setBearbeite(null); }}><Vorlage f={f} ansicht={ansicht} kopf={kopf} /></div>
              </GriffKontext.Provider>
            )}
            {i > 0 && <button onClick={() => blaettern(i - 1)} title="Vorige Folie" className="absolute left-1 top-1/2 -translate-y-1/2 rounded-full bg-background/90 p-1.5 shadow hover:bg-background"><ChevronLeft className="h-5 w-5" /></button>}
            {i < folien.length - 1 && <button onClick={() => blaettern(i + 1)} title="Nächste Folie" className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-background/90 p-1.5 shadow hover:bg-background"><ChevronRight className="h-5 w-5" /></button>}
          </div>
          {gewaehltEl && (
            <ElementLeiste el={gewaehltEl} setze={setzeEl} onDuplizieren={duplizieren} onVorn={() => ebene(true)} onHinten={() => ebene(false)} onLoeschen={loeschen} />
          )}
          {!frei && !gewaehltEl && (
            <GriffLeiste f={f} ansicht={ansicht} griffe={griffe} gewaehlt={griffWahl} onWahl={setGriffWahl} feldSetzen={feldSetzen} lageSetzen={lageSetzen} merke={merke}
              onKarte={() => { if (geaendert) onSpeichern(folien); onKarte?.(i); }} />
          )}
        </div>

        )}

        {/* Folien der Karte */}
        <div className="flex items-center gap-2 overflow-x-auto border-t px-4 py-2">
          {folien.map((x, j) => (
            <button key={x.id || j} onClick={() => blaettern(j)} title={folienName(x)} className={`w-28 shrink-0 overflow-hidden rounded border ${j === i ? 'ring-2 ring-primary' : 'opacity-70 hover:opacity-100'}`}>
              <div className="pointer-events-none aspect-video overflow-hidden"><div className="w-[800%] origin-top-left scale-[0.125]"><FolieAnzeige folie={x} ansicht={ansicht} kopf={kopf} /></div></div>
            </button>
          ))}
          <button onClick={neueFolie} title="Leere Folie dahinter" className="flex aspect-video w-20 shrink-0 flex-col items-center justify-center rounded border-2 border-dashed text-[11px] text-muted-foreground hover:border-primary hover:text-foreground"><Plus className="h-4 w-4" />Leere Folie</button>
        </div>
      </div>
    </div>
  );
}

/** Vorlagenfolie eingepasst anzeigen (noch ohne Griffe). */
function Vorlage({ f, ansicht, kopf }) {
  const [platz, breite] = useEinpassen();
  return (
    <div ref={platz} className="flex h-full w-full items-center justify-center">
      <div style={{ width: breite }}><FolieAnzeige key={`${f.id}${ansicht}`} folie={f} ansicht={ansicht} kopf={kopf} /></div>
    </div>
  );
}