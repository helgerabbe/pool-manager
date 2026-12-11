import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import { AUFSTELLUNGEN, BILDUNG, ROLLEN_VORSCHLAEGE, ZIEHUNGEN } from '@/lib/regieFolien';

const Wahl = ({ werte, wert, onWahl }) => (
  <div className="flex flex-wrap gap-1">
    {Object.entries(werte).map(([k, l]) => (
      <button key={k} onClick={() => onWahl(k)} className={`rounded-full border px-2.5 py-1 text-xs ${wert === k ? 'border-primary bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'}`}>{typeof l === 'string' ? l : l.name}</button>
    ))}
  </div>
);
const Zahl = ({ wert, onWert, min = 1, max = 99, einheit }) => (
  <label className="flex items-center gap-1 text-xs text-muted-foreground">
    <Input type="number" min={min} max={max} value={wert ?? ''} onChange={(e) => onWert(e.target.value === '' ? null : Math.max(min, Math.min(max, Number(e.target.value))))} className="h-8 w-16 text-sm" /> {einheit}
  </label>
);
// Mehrere Einträge als Textfeld: eine Zeile je Eintrag.
const Zeilen = ({ wert, onWert, platzhalter, rows = 3 }) => (
  <Textarea rows={rows} value={(wert || []).join('\n')} onChange={(e) => onWert(e.target.value.split('\n'))} placeholder={platzhalter} className="text-sm" />
);

/**
 * Felder einer Regiefolie (Etappe 4): Raum/Gruppen/Rollen, Runden und Timer, Zufall, Stundenüberblick.
 * aendern(patch) ändert die Folie; planung = Überblick aus der Stunde (nur für „ablauf“).
 */
export default function RegieFelder({ f, aendern, planung }) {
  const setze = (k, w) => aendern({ [k]: w });
  if (f.vorlage === 'raum') {
    const mitGruppen = ['tische', 'staende'].includes(f.aufstellung || 'tische');
    const rollen = (f.rollen || []).filter(Boolean);
    return (
      <div className="space-y-2">
        <Input value={f.titel || ''} onChange={(e) => setze('titel', e.target.value)} placeholder="Titel, z. B. „So arbeiten wir“" className="h-8 text-sm" />
        <p className="text-[11px] font-semibold text-muted-foreground">Aufstellung</p>
        <Wahl werte={AUFSTELLUNGEN} wert={f.aufstellung || 'tische'} onWahl={(k) => setze('aufstellung', k)} />
        {mitGruppen && (
          <div className="flex flex-wrap items-center gap-3">
            <Zahl wert={f.gruppen} onWert={(w) => setze('gruppen', w)} max={8} einheit={f.aufstellung === 'staende' ? 'Stände' : 'Gruppen'} />
            <Wahl werte={BILDUNG} wert={f.bildung || 'tisch'} onWahl={(k) => setze('bildung', k)} />
          </div>
        )}
        <p className="text-[11px] font-semibold text-muted-foreground">Rollen in jeder Gruppe (optional)</p>
        <div className="flex flex-wrap gap-1">
          {ROLLEN_VORSCHLAEGE.map((r) => {
            const an = rollen.includes(r);
            return <button key={r} onClick={() => setze('rollen', an ? rollen.filter((x) => x !== r) : [...rollen, r].slice(0, 4))} className={`rounded-full border px-2.5 py-1 text-xs ${an ? 'border-primary bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted'}`}>{r}</button>;
          })}
        </div>
      </div>
    );
  }
  if (f.vorlage === 'runden') return (
    <div className="space-y-2">
      <Input value={f.titel || ''} onChange={(e) => setze('titel', e.target.value)} placeholder="Titel, z. B. „Kugellager“" className="h-8 text-sm" />
      <div className="flex flex-wrap items-center gap-3">
        <Zahl wert={f.runden} onWert={(w) => setze('runden', w)} max={12} einheit="Runden" />
        <Zahl wert={f.rundenzeit} onWert={(w) => setze('rundenzeit', w)} max={30} einheit="Min. je Runde" />
      </div>
      <Input value={f.wechsel || ''} onChange={(e) => setze('wechsel', e.target.value)} placeholder="Wer wechselt wohin? z. B. „Der Außenkreis rückt einen Platz weiter.“" className="h-8 text-sm" />
      <Zeilen wert={f.fragen} onWert={(w) => setze('fragen', w)} platzhalter="Optional: eine Frage oder ein Auftrag je Runde, eine Zeile je Runde" />
    </div>
  );
  if (f.vorlage === 'zufall') return (
    <div className="space-y-2">
      <Input value={f.titel || ''} onChange={(e) => setze('titel', e.target.value)} placeholder="Titel, z. B. „Wer ist dran?“" className="h-8 text-sm" />
      <Wahl werte={ZIEHUNGEN} wert={f.ziehung || 'zahl'} onWahl={(k) => setze('ziehung', k)} />
      {f.ziehung === 'zahl' || !f.ziehung ? <Zahl wert={f.bis} onWert={(w) => setze('bis', w)} min={2} einheit="Nummern (z. B. Platz in der Klassenliste)" />
        : f.ziehung !== 'wuerfel' && <Zeilen wert={f.eintraege} onWert={(w) => setze('eintraege', w)} platzhalter={f.ziehung === 'name' ? 'Ein Name je Zeile (später kommen die Namen aus der 910-App)' : 'Ein Eintrag je Zeile'} rows={4} />}
    </div>
  );
  if (f.vorlage === 'ablauf') return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Input value={f.titel || ''} onChange={(e) => setze('titel', e.target.value)} placeholder="Thema der Stunde" className="h-8 flex-1 text-sm" />
        {planung && <Button size="sm" variant="outline" className="h-8 gap-1 text-xs" onClick={() => aendern({ titel: planung.titel, ziel: planung.ziel, schritte: planung.schritte })} title="Thema, Ziel und Schritte aus der Planung übernehmen"><RefreshCw className="h-3.5 w-3.5" />Aus der Planung</Button>}
      </div>
      <Input value={f.ziel || ''} onChange={(e) => setze('ziel', e.target.value)} placeholder="Ziel, z. B. „Am Ende kannst du …“" className="h-8 text-sm" />
      <Zeilen wert={f.schritte} onWert={(w) => setze('schritte', w)} platzhalter="Schritte der Stunde, eine Zeile je Schritt" rows={4} />
    </div>
  );
  return null;
}
