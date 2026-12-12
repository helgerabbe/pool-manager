import React from 'react';
import { X, Maximize2, Minimize2, ChevronLeft, ChevronRight, Trash2, Pencil, SlidersHorizontal, Sparkles, Monitor, Tablet, ChevronDown, Wand2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import FolieAnzeige from '@/components/aktivitaetengalerie/foliensatz/FolieAnzeige';
import FeinschliffRahmen from '@/components/stundenbau/FeinschliffRahmen';
import { bausteinTyp, folienName, verbundBereich, istOffen } from '@/lib/stundenbaukasten';
import useBausteinKatalog from '@/hooks/useBausteinKatalog';
import { KategorieChip, ZustandChip } from './KategorieWahl';
import { istFreieFolie } from '@/lib/schnellFolien';
import FolieHinzuButton from './FolieHinzuButton';
import FolienTexte from './FolienTexte';
import ArbeitsAuftrag from './ArbeitsAuftrag';
import RegiePanel from './RegiePanel';
import UebungVorschau from '@/components/uebung/UebungVorschau';

/**
 * Karten-Schublade (2026-12-09, Etappe 6): oben Kopf, darunter Folien und Vorschau (Tafel oder Schülergerät).
 * Das Gespräch führt seit Etappe 6 der schwebende Assistent (Fokus Karte/Folie); nr/onNr teilen beide.
 */
export default function EditorPanel({ b, kopf, stundeKi, nr: nrAussen, onNr, breit, onBreit, onAendern, onKategorie, onDanach, onHausaufgabe, onSchliessen, onDesign, planung, onUebung, uebungStand, onAssistent, onAusarbeiten }) {
  const { finde } = useBausteinKatalog();
  const folien = b.folien || [];
  const [nrIntern, setNrIntern] = React.useState(0);
  const nr = nrAussen ?? nrIntern;
  const setNr = onNr ?? setNrIntern;
  const [ansicht, setAnsicht] = React.useState('lehrer');
  const [fein, setFein] = React.useState(false);
  const [details, setDetails] = React.useState(false);
  const typ = bausteinTyp(b);
  const uk = b.unterkategorie && typ !== 'methode' ? finde(typ, b.unterkategorie) : null;
  const i = Math.min(nr, Math.max(folien.length - 1, 0));
  const folie = folien[i];

  React.useEffect(() => { setFein(false); }, [b.id]);

  const setze = (patch) => onAendern({ ...b, ...patch });

  const loeschen = () => {
    const [a, z] = verbundBereich(folien, i);
    if (z > a && !window.confirm(`Diese Folie ist fest mit ${z - a} weiteren Folie(n) verbunden. Den ganzen Verbund löschen?`)) return;
    setze({ folien: folien.filter((_, j) => j < a || j > z) }); setNr(Math.max(0, a - 1));
  };
  const feinAendern = (liste) => setze({ folien: folien.map((f) => (f.id === folie.id ? { ...f, feinschliff: { ...f.feinschliff, [ansicht]: liste } } : f)) });

  return (
    // Schublade (Konzept „Benutzeroberfläche“): legt sich von rechts über die Arbeitsfläche, so breit wie nötig.
    <aside className={`absolute inset-y-0 right-0 z-30 flex flex-col border-l bg-background shadow-2xl animate-in slide-in-from-right duration-200 ${breit ? 'w-[min(72vw,1100px)]' : 'w-[min(36rem,90vw)]'}`}>
      {/* Kopf */}
      <div className="space-y-2 border-b p-4">
        <div className="flex items-center gap-2">
          <Input value={b.titel || ''} onChange={(e) => setze({ titel: e.target.value, titel_auto: false })} placeholder="Titel der Karte" className="h-8 flex-1 font-display font-bold" />
          <Input value={b.minuten || ''} type="number" onChange={(e) => setze({ minuten: Number(e.target.value) || null })} placeholder="Min." className="h-8 w-16" title="Grober Richtwert" />
          <button onClick={onBreit} title={breit ? 'Schublade schmaler' : 'Schublade breiter'} className="rounded p-1.5 text-muted-foreground hover:bg-muted">{breit ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}</button>
          <button onClick={onSchliessen} title="Schublade schließen" className="rounded p-1.5 text-muted-foreground hover:bg-muted"><X className="h-4 w-4" /></button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {typ === 'methode' ? <span className="rounded-full border px-3 py-1 text-xs text-muted-foreground">Methode · {b.methode}</span> : <KategorieChip b={b} onWahl={onKategorie} gross />}
          <ZustandChip b={b} onZustand={(z) => setze({ zustand: z })} />
          {uk && <span className="min-w-0 flex-1 truncate text-[11px] text-muted-foreground" title={`Passt, wenn ${uk.passt}. Erzeugt: ${uk.erzeugt}`}>{uk.dauer} · Geräte: {uk.geraete}</span>}
        </div>
        <button onClick={() => setDetails(!details)} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
          <ChevronDown className={`h-3 w-3 transition-transform ${details ? 'rotate-180' : ''}`} /> Beschreibung und Geräte
        </button>
        {details && (
          <div className="space-y-2">
            <Textarea rows={2} value={b.beschreibung || ''} onChange={(e) => setze({ beschreibung: e.target.value })} placeholder="Was passiert in diesem Baustein?" className="text-sm" />
            <div className="flex w-fit rounded-lg border p-0.5 text-xs">
              {[['tafel', 'Nur Tafel'], ['geraet', 'Schüler arbeiten am Gerät']].map(([k, l]) => (
                <button key={k} onClick={() => setze({ geraet: k })} className={`rounded-md px-2 py-1 ${b.geraet === k ? 'bg-primary text-primary-foreground' : ''}`}>{l}</button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {/* Folien und Vorschau */}
        <div className="space-y-3 p-4">
          {typ === 'arbeiten' && (
            <ArbeitsAuftrag b={b} uk={uk} stundeKi={stundeKi} onSetze={setze} onKategorie={onKategorie}
              onDanach={(art) => onDanach?.(b, art)} onHausaufgabe={(t) => onHausaufgabe?.(t)} onUebung={(art) => onUebung?.(b, art)} />
          )}
          {typ !== 'arbeiten' && typ !== 'methode' && (
            <RegiePanel b={b} typ={typ} planung={planung} onFolien={(l) => setze({ folien: l })} onZeigen={(j) => { setNr(j); setAnsicht('lehrer'); }} />
          )}
          <div className="flex items-center gap-2">
            <div className="flex rounded-lg border p-0.5 text-xs">
              {[['lehrer', 'Tafel', Monitor], ['schueler', 'Schülergerät', Tablet]].map(([k, l, Icon]) => (
                <button key={k} onClick={() => setAnsicht(k)} className={`flex items-center gap-1 rounded-md px-2 py-1 ${ansicht === k ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}><Icon className="h-3.5 w-3.5" />{l}</button>
              ))}
            </div>
            {folien.length > 0 && <>
              <button disabled={i <= 0} onClick={() => setNr(i - 1)} className="rounded p-1 hover:bg-muted disabled:opacity-30"><ChevronLeft className="h-4 w-4" /></button>
              <span className="text-xs text-muted-foreground">Folie {i + 1} von {folien.length}</span>
              <button disabled={i >= folien.length - 1} onClick={() => setNr(i + 1)} className="rounded p-1 hover:bg-muted disabled:opacity-30"><ChevronRight className="h-4 w-4" /></button>
            </>}
            <div className="ml-auto flex items-center gap-1">
              <FolieHinzuButton onFolie={(f) => { const l = [...folien]; l.splice(folien.length ? i + 1 : 0, 0, f); setze({ folien: l }); setNr(folien.length ? i + 1 : 0); }} />
              {folie && istFreieFolie(folie) && <button onClick={() => onDesign(i)} title="Im Foliendesigner bearbeiten" className="rounded p-1.5 text-muted-foreground hover:bg-muted"><Pencil className="h-4 w-4" /></button>}
              {folie && <button onClick={() => setFein(!fein)} disabled={b.vorlage} title={b.vorlage ? 'Erst die Methode füllen' : 'Manueller Feinschliff: verschieben, ausblenden, Texte per Doppelklick'} className={`rounded p-1.5 hover:bg-muted disabled:opacity-30 ${fein ? 'bg-primary text-primary-foreground hover:bg-primary' : 'text-muted-foreground'}`}><SlidersHorizontal className="h-4 w-4" /></button>}
              {folie && <button onClick={loeschen} title="Folie löschen" className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-destructive"><Trash2 className="h-4 w-4" /></button>}
            </div>
          </div>

          {ansicht === 'schueler' && b.uebung_id ? (
            <UebungVorschau id={b.uebung_id} stand={uebungStand} />
          ) : folie ? (
            <FeinschliffRahmen key={`${folie.id}${ansicht}`} aktiv={fein} anpassungen={folie.feinschliff?.[ansicht]} onAendern={feinAendern}>
              <FolieAnzeige folie={folie} ansicht={ansicht} kopf={kopf} />
            </FeinschliffRahmen>
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed text-center text-sm text-muted-foreground">
              <Sparkles className="h-5 w-5" />
              <p>Noch keine Folie. Sag dem Assistenten, was hier passieren soll,<br />oder lege über „+ Folie“ selbst eine an.</p>
            </div>
          )}

          {folien.length > 1 && (
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {folien.map((f, j) => (
                <button key={f.id || j} onClick={() => setNr(j)} title={folienName(f)} className={`w-24 shrink-0 overflow-hidden rounded border ${j === i ? 'ring-2 ring-primary' : 'opacity-70 hover:opacity-100'}`}>
                  <div className="pointer-events-none aspect-video overflow-hidden"><div className="origin-top-left scale-[0.125] w-[800%]"><FolieAnzeige folie={f} ansicht={ansicht} kopf={kopf} /></div></div>
                </button>
              ))}
            </div>
          )}
          <FolienTexte folien={folien} onFolien={(l) => setze({ folien: l })} planung={planung} />
        </div>

      </div>
      {/* Fußzeile: Ausarbeiten oder Assistent fragen, Fertig */}
      <div className="flex items-center gap-2 border-t px-4 py-2.5">
        {typ !== 'methode' && istOffen(b) && !b.ausgearbeitet ? (
          <Button size="sm" variant="outline" onClick={onAusarbeiten}><Wand2 className="h-4 w-4" /> Ausarbeiten</Button>
        ) : (
          <Button size="sm" variant="outline" onClick={onAssistent}><Sparkles className="h-4 w-4" /> Assistent fragen</Button>
        )}
        <Button size="sm" className="ml-auto" title="Karte als fertig markieren und schließen" onClick={() => { setze({ zustand: 'fertig' }); onSchliessen(); }}><Check className="h-4 w-4" /> Fertig</Button>
      </div>
    </aside>
  );
}
