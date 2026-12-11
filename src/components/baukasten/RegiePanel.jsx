import React from 'react';
import { ChevronDown, Eye, Users, RefreshCw } from 'lucide-react';
import { istRegie } from '@/lib/regieFolien';
import { folienAusRezept } from '@/lib/bausteinKatalog';
import { FOLIEN_VORLAGEN } from '@/lib/folienVorlagen';
import RegieFelder from './RegieFelder';

/**
 * Regie einer Karte (Etappe 4): die Felder ihrer Regiefolien (Raum, Runden, Zufall, Stundenüberblick) direkt oben im Editor.
 * Bei Gesprächen zwei Zusätze zum Ein- und Ausschalten: Aufstellung (Innen-/Außenkreis, Podium, Linie …) und Runden.
 */
export default function RegiePanel({ b, typ, planung, onFolien, onZeigen }) {
  const folien = b.folien || [];
  const [offen, setOffen] = React.useState(true);
  const regie = folien.map((f, i) => [f, i]).filter(([f]) => istRegie(f));
  const gespraech = typ === 'gespraech';
  const raumIdx = folien.findIndex((f) => f.vorlage === 'raum');
  const rundenIdx = folien.findIndex((f) => f.vorlage === 'runden');

  // Stundenüberblick ohne Schritte: einmal aus der Planung füllen.
  const ablaufLeer = folien.find((f) => f.vorlage === 'ablauf' && !(f.schritte || []).some(Boolean));
  React.useEffect(() => {
    if (!ablaufLeer || !planung?.schritte?.length) return;
    onFolien(folien.map((f) => (f.id === ablaufLeer.id ? { ...f, titel: planung.titel, ziel: f.ziel || planung.ziel, schritte: planung.schritte } : f)));
  }, [ablaufLeer?.id]);

  if (!regie.length && !gespraech) return null;

  const umschalten = (art) => {
    if (art === 'raum') {
      if (raumIdx >= 0) return onFolien(folien.filter((_, j) => j !== raumIdx));
      return onFolien([...folienAusRezept(['vorlage:aufstellung']), ...folien]);
    }
    if (rundenIdx >= 0) return onFolien(folien.filter((_, j) => j !== rundenIdx));
    const neu = folienAusRezept(['vorlage:runden']).map((f) => ({ ...f, titel: 'Gesprächsrunden', wechsel: 'Beim Signal rückt der Außenkreis einen Platz weiter.' }));
    const l = [...folien]; l.splice(raumIdx + 1, 0, ...neu);
    return onFolien(l);
  };
  const aendern = (i, p) => onFolien(folien.map((f, j) => (j === i ? { ...f, ...p } : f)));

  return (
    <div className="rounded-xl border bg-card">
      <button onClick={() => setOffen(!offen)} className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-semibold">
        {gespraech ? 'Zusätze für das Gespräch' : 'Regie'} <ChevronDown className={`ml-auto h-4 w-4 transition-transform ${offen ? 'rotate-180' : ''}`} />
      </button>
      {offen && (
        <div className="space-y-3 border-t p-3">
          {gespraech && (
            <div className="flex flex-wrap gap-2">
              {[['raum', 'Aufstellung im Raum', Users, raumIdx >= 0], ['runden', 'Runden mit Wechselsignal', RefreshCw, rundenIdx >= 0]].map(([k, l, Icon, an]) => (
                <button key={k} onClick={() => umschalten(k)} className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs ${an ? 'border-primary bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'}`}>
                  <Icon className="h-3.5 w-3.5" />{l}{an ? ' ✓' : ''}
                </button>
              ))}
              {!regie.length && <p className="w-full text-[11px] text-muted-foreground">Für Kugellager, Fishbowl, Talkshow oder Debatte: Aufstellung und Runden kommen als eigene Folien vor das Gespräch.</p>}
            </div>
          )}
          {regie.map(([f, i]) => (
            <div key={f.id || i} className="space-y-1.5 rounded-lg border bg-background p-2.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold">{FOLIEN_VORLAGEN[f.vorlage]?.name}</span>
                <span className="text-[11px] text-muted-foreground">Folie {i + 1}</span>
                <button onClick={() => onZeigen(i)} title="In der Vorschau zeigen" className="ml-auto rounded p-1 text-muted-foreground hover:bg-muted"><Eye className="h-3.5 w-3.5" /></button>
              </div>
              <RegieFelder f={f} aendern={(p) => aendern(i, p)} planung={planung} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
