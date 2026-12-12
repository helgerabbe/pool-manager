import React from 'react';
import { toast } from 'sonner';
import { X, Maximize2, Minimize2, Loader2, Send, ChevronLeft, ChevronRight, Trash2, Pencil, SlidersHorizontal, Sparkles, Monitor, Tablet, ChevronDown, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import FreitextMitSprache from '@/components/stundenplaner/FreitextMitSprache';
import FolieAnzeige from '@/components/aktivitaetengalerie/foliensatz/FolieAnzeige';
import FeinschliffRahmen from '@/components/stundenbau/FeinschliffRahmen';
import { bausteinTyp, alsPhase, hatMethode, folienName, verbundBereich, istOffen } from '@/lib/stundenbaukasten';
import { werkstattFragen, ausarbeitenKarte } from '@/lib/kiBaukasten';
import { KATEGORIEN } from '@/lib/bausteinKatalog';
import useBausteinKatalog from '@/hooks/useBausteinKatalog';
import { KategorieChip, ZustandChip, kategorieText } from './KategorieWahl';
import { folieAusWunsch, folieUeberarbeiten, vorschlaegeZurPhase, fuelleVorlage, standardFolieFuellen } from '@/lib/kiStundenbau';
import { istBefuellbar } from '@/lib/befuellbareStandardfolien';
import { istFreieFolie } from '@/lib/schnellFolien';
import FolieHinzuButton from './FolieHinzuButton';
import FolienTexte from './FolienTexte';
import ArbeitsAuftrag from './ArbeitsAuftrag';
import RegiePanel from './RegiePanel';
import UebungVorschau from '@/components/uebung/UebungVorschau';

// Welche Art Folie der Assistent für eine Kategorie baut (2026-12-11; genauer, wenn eine Unterkategorie gewählt ist).
const ART_FUER_TYP = {
  frei: 'Inhaltsfolie', einsteigen: 'Einstiegsfolie (Ritual, Stundenüberblick, Anknüpfen oder Impuls)', zeigen: 'Inhaltsfolie (die Lehrkraft zeigt oder erklärt)',
  organisieren: 'Methodenfolie (Phase ankündigen) oder Organisationsfolie', gespraech: 'Impuls- oder Fokusfolie mit Leitfrage für ein Gespräch',
  arbeiten: 'Aufgabenfolie (Schüler bearbeiten eine Aufgabe)', vorstellen: 'Folie, auf der Schüler ihre Ergebnisse präsentieren',
  live: 'Sammlung oder Abstimmung (alle geben ein, die Tafel zeigt das Ergebnis)', spielen: 'Spielfolie (Regel, Ablauf, Punktestand)',
  beenden: 'Abschlussfolie (Reflexion, Hausaufgabe oder Ausblick)', methode: 'Folie passend zur Methode',
};
const PLATZHALTER = {
  frei: 'Was soll hier passieren?', einsteigen: 'z. B. „Bild einer leeren Innenstadt, Frage: Was ist hier passiert?“',
  zeigen: 'z. B. „Drei Folien, die erklären, wie man den Kreisumfang berechnet“',
  organisieren: 'z. B. „Kündige die Partnerarbeit an: zu zweit, 5 Minuten“', gespraech: 'z. B. „Leitfrage: Warum lügen Werbeplakate nie ganz?“',
  arbeiten: 'z. B. „Buch S. 34, Nr. 3–4, mit dem Nachbarn, 15 Minuten“', vorstellen: 'z. B. „Zwei Paare stellen ihre Mindmap vor“',
  live: 'z. B. „Umfrage: Wie sicher fühlst du dich beim Thema?“', spielen: 'z. B. „Quiz mit zehn Fragen zur Bruchrechnung“',
  beenden: 'z. B. „Exit-Ticket mit zwei Fragen zum Kreisumfang“', methode: 'Antworte auf die Fragen oder sag, was anders sein soll',
};

/**
 * Seiteneditor eines Bausteins (2026-12-09): oben Kopf und Folien, in der Mitte die Vorschau
 * (Tafel oder Schülergerät), unten das Gespräch mit dem Assistenten. Die Arbeitsfläche bleibt sichtbar.
 */
// ausarbeiten = Editor wurde über „Ausarbeiten“ geöffnet: die Werkstatt stellt zuerst ihre Rückfragen (2026-12-11).
export default function EditorPanel({ b, kopf, stundeKi, startFolie = 0, ausarbeiten = false, breit, onBreit, onAendern, onKategorie, onDanach, onHausaufgabe, onSchliessen, onDesign, planung, onUebung, uebungStand }) {
  const { finde } = useBausteinKatalog();
  const folien = b.folien || [];
  const [nr, setNr] = React.useState(startFolie);
  const [ansicht, setAnsicht] = React.useState('lehrer');
  const [text, setText] = React.useState('');
  const [denkt, setDenkt] = React.useState(false);
  const [modus, setModus] = React.useState(folien.length ? 'aendern' : 'neu');
  const [fein, setFein] = React.useState(false);
  const [details, setDetails] = React.useState(false);
  const [fragen, setFragen] = React.useState(null);
  const typ = bausteinTyp(b);
  const uk = b.unterkategorie && typ !== 'methode' ? finde(typ, b.unterkategorie) : null;
  // Auftrag an den Assistenten: Kategorie und, falls gewählt, was die Unterkategorie erzeugen soll.
  const folienArt = uk ? `${KATEGORIEN[typ]?.label} – ${uk.name}. Erzeugt: ${uk.erzeugt}` : ART_FUER_TYP[typ] || 'Inhaltsfolie';
  const platzhalter = uk ? `Beschreib kurz: ${uk.braucht}` : PLATZHALTER[typ] || PLATZHALTER.frei;
  const methodenVorlage = hatMethode(b) && b.vorlage && folien.length > 0;
  // Werkstatt: Rückfragen aus „braucht“ der Unterkategorie, dann Folien anlegen und füllen.
  const [werkstatt, setWerkstatt] = React.useState(ausarbeiten && !methodenVorlage);
  const [wsFragen, setWsFragen] = React.useState(null);
  const i = Math.min(nr, Math.max(folien.length - 1, 0));
  const folie = folien[i];
  const gespraech = b.gespraech || [];
  const scroller = React.useRef(null);
  const anzahl = React.useRef(gespraech.length);

  React.useEffect(() => { setNr(startFolie); }, [b.id, startFolie]);
  React.useEffect(() => { setModus((b.folien || []).length ? 'aendern' : 'neu'); setFragen(null); setFein(false); }, [b.id]);
  React.useEffect(() => { setWerkstatt(ausarbeiten && !methodenVorlage); setWsFragen(null); }, [b.id, ausarbeiten]);
  React.useEffect(() => {
    if (!werkstatt || wsFragen) return;
    let ab = false;
    setDenkt(true);
    werkstattFragen(stundeKi, b, uk)
      .then((r) => { if (!ab) setWsFragen(r || { fragen: [] }); })
      .catch(() => { if (!ab) setWsFragen({ fragen: [] }); })
      .finally(() => { if (!ab) setDenkt(false); });
    return () => { ab = true; setDenkt(false); };
  }, [b.id, werkstatt]);
  // Nur den Editor selbst ans Gesprächsende scrollen (nicht die ganze Seite), und nur bei neuen Nachrichten.
  React.useEffect(() => {
    if (gespraech.length === anzahl.current && !denkt) return;
    anzahl.current = gespraech.length;
    const el = scroller.current; if (el) el.scrollTop = el.scrollHeight;
  }, [gespraech.length, denkt]);

  const setze = (patch) => onAendern({ ...b, ...patch });
  const merken = (eintraege, patch = {}) => setze({ ...patch, gespraech: [...gespraech, ...eintraege].slice(-30) });

  // Methodenvorlage: der Assistent stellt zuerst seine Fragen, jeweils mit fertigem Vorschlag.
  React.useEffect(() => {
    if (!methodenVorlage || fragen) return;
    let ab = false;
    setDenkt(true);
    vorschlaegeZurPhase(stundeKi, alsPhase(b), folien)
      .then((r) => { if (!ab) setFragen(r || { fragen: [] }); })
      .catch(() => { if (!ab) setFragen({ fragen: [] }); })
      .finally(() => { if (!ab) setDenkt(false); });
    return () => { ab = true; setDenkt(false); };
  }, [b.id, methodenVorlage]);

  const senden = async (eingabe) => {
    const wunsch = (eingabe ?? text).trim();
    if (!wunsch || denkt) return;
    setText('');
    setDenkt(true);
    const phase = alsPhase(b);
    try {
      if (werkstatt) {
        const entscheidungen = [...(wsFragen?.fragen || []).map((q) => `${q.frage} Vorschlag: ${q.vorschlag}`), `Antwort der Lehrkraft: ${wunsch}`].join('\n');
        const neu = await ausarbeitenKarte(stundeKi, b, uk, entscheidungen);
        merken([{ role: 'user', content: wunsch }, { role: 'assistant', content: `Ich habe die Karte ausgearbeitet (${neu.folien.length} Folie${neu.folien.length === 1 ? '' : 'n'}). Schau sie dir in der Vorschau an und sag mir, was ich ändern soll. Wenn alles passt: „Fertig“.` }], { folien: neu.folien, vorlage: false, ausgearbeitet: true });
        setWerkstatt(false); setWsFragen(null); setModus('aendern'); setNr(0);
      } else if (methodenVorlage) {
        const entscheidungen = [...(fragen?.fragen || []).map((q) => `${q.frage} Vorschlag: ${q.vorschlag}`), `Antwort der Lehrkraft: ${wunsch}`].join('\n');
        const neu = await fuelleVorlage(stundeKi, phase, folien, entscheidungen);
        merken([{ role: 'user', content: wunsch }, { role: 'assistant', content: `Ich habe die ${neu.length} Folien der Methode mit den Inhalten deiner Stunde gefüllt. Sag mir, was du noch ändern möchtest.` }], { folien: neu, vorlage: false, ausgearbeitet: true });
        setModus('aendern');
      } else if (modus === 'aendern' && folie && istBefuellbar(folie)) {
        // Befuellbare Standardfolie: bleibt dieselbe Folie, nur Aufgabe, Sozialform und Minuten werden gesetzt.
        const neu = await standardFolieFuellen(stundeKi, phase, folie, wunsch);
        merken([{ role: 'user', content: wunsch }, { role: 'assistant', content: `Ich habe Folie ${i + 1} „${folienName(neu)}“ gefüllt${neu.inhalt ? `: „${neu.inhalt}“` : ''}.` }], { folien: folien.map((f, j) => (j === i ? neu : f)) });
      } else if (modus === 'aendern' && folie) {
        const neu = await folieUeberarbeiten(stundeKi, phase, folie, wunsch);
        merken([{ role: 'user', content: wunsch }, { role: 'assistant', content: `Ich habe Folie ${i + 1} „${neu.titel || folienName(neu)}“ überarbeitet.` }], { folien: folien.map((f, j) => (j === i ? neu : f)) });
      } else {
        const neu = await folieAusWunsch(stundeKi, phase, folienArt, wunsch, folien, true);
        const pos = folien.length ? i + 1 : 0;
        const liste = [...folien]; liste.splice(pos, 0, neu);
        merken([{ role: 'user', content: wunsch }, { role: 'assistant', content: `Ich habe die Folie „${neu.titel || folienName(neu)}“ erstellt. Du kannst sie jetzt ändern lassen oder eine weitere dahinter bauen.` }], { folien: liste });
        setNr(pos); setModus('aendern');
      }
    } catch {
      toast.error('Der Assistent hat nicht geantwortet. Bitte noch einmal versuchen.');
      setText(wunsch);
    } finally { setDenkt(false); }
  };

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

      <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto">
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
              <p>Noch keine Folie. Beschreib unten, was hier passieren soll,<br />oder lege über „+ Folie“ selbst eine an.</p>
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

        {/* Gespräch mit dem Assistenten */}
        <div className="space-y-2 border-t p-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Sparkles className="h-3.5 w-3.5 shrink-0 text-accent" /> <span className="truncate">Du baust: {typ === 'methode' ? `Methode ${b.methode}` : kategorieText(b, finde)} „{b.titel || 'ohne Titel'}“</span></p>
          {werkstatt && (
            <div className="space-y-2 rounded-xl border bg-card p-3 text-sm">
              {!wsFragen ? <p className="text-muted-foreground">Ich schaue, was ich für diese Karte noch wissen muss …</p> : (
                <>
                  {wsFragen.einleitung && <p>{wsFragen.einleitung}</p>}
                  {wsFragen.fragen?.length > 0 && (
                    <ol className="list-decimal space-y-1.5 pl-5">
                      {wsFragen.fragen.map((q, j) => <li key={j}><span className="font-medium">{q.frage}</span><br /><span className="text-muted-foreground">Vorschlag: {q.vorschlag}</span></li>)}
                    </ol>
                  )}
                  <Button size="sm" variant="outline" disabled={denkt} onClick={() => senden('Alle Vorschläge passen so.')}><Wand2 className="h-4 w-4" /> Vorschläge übernehmen und ausarbeiten</Button>
                </>
              )}
            </div>
          )}
          {!werkstatt && !methodenVorlage && typ !== 'methode' && istOffen(b) && !b.ausgearbeitet && (
            <Button size="sm" variant="outline" disabled={denkt} onClick={() => setWerkstatt(true)}><Wand2 className="h-4 w-4" /> Ausarbeiten</Button>
          )}
          {methodenVorlage && fragen?.fragen?.length > 0 && (
            <div className="space-y-2 rounded-xl border bg-card p-3 text-sm">
              {fragen.einleitung && <p>{fragen.einleitung}</p>}
              <ol className="list-decimal space-y-1.5 pl-5">
                {fragen.fragen.map((q, j) => <li key={j}><span className="font-medium">{q.frage}</span><br /><span className="text-muted-foreground">Vorschlag: {q.vorschlag}</span></li>)}
              </ol>
              <Button size="sm" variant="outline" disabled={denkt} onClick={() => senden('Alle Vorschläge passen so.')}>Vorschläge übernehmen und Folien füllen</Button>
            </div>
          )}
          {gespraech.slice(-8).map((m, j) => (
            <div key={j} className={`rounded-xl px-3 py-2 text-sm ${m.role === 'user' ? 'ml-10 bg-muted' : 'mr-10 border bg-card'}`}>{m.content}</div>
          ))}
          {denkt && <p className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> Der Assistent arbeitet …</p>}
          {!methodenVorlage && !werkstatt && folien.length > 0 && (
            <div className="flex w-fit rounded-lg border p-0.5 text-xs">
              {[['aendern', `Folie ${i + 1} ändern`], ['neu', 'Neue Folie dahinter']].map(([k, l]) => (
                <button key={k} onClick={() => setModus(k)} className={`rounded-md px-2 py-1 ${modus === k ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}>{l}</button>
              ))}
            </div>
          )}
          <FreitextMitSprache rows={3} value={text} onChange={setText} placeholder={methodenVorlage || werkstatt ? PLATZHALTER.methode : modus === 'aendern' && folie && istBefuellbar(folie) ? 'Was steht an? z. B. „Buch S. 34, Nr. 3–4, mit dem Nachbarn, 15 Minuten“' : modus === 'aendern' && folie ? 'Was soll an dieser Folie anders werden?' : platzhalter} />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" title="Karte als fertig markieren und schließen" onClick={() => { setze({ zustand: 'fertig' }); onSchliessen(); }}>Fertig</Button>
            <Button size="sm" disabled={denkt || !text.trim()} onClick={() => senden()}><Send className="h-4 w-4" /> Senden</Button>
          </div>
        </div>
      </div>
    </aside>
  );
}
