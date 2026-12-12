import React from 'react';
import { Sparkles } from 'lucide-react';
import { GRUPPEN, SITUATIONEN, situation } from '@/lib/planungssituationen';

/**
 * Die erste Frage des Assistenten auf einer neuen Stunde (Etappe 8, Konzept „Planungssituationen“): „Was brauchst du?“
 * Die Situationen sind die Antwortkacheln, in drei Gruppen; „Lass mich mal machen“ steht für sich.
 * kompakt = im schmalen Assistentenfenster (eine Spalte), sonst auf der leeren Arbeitsfläche.
 */
export default function SituationsWahl({ onWahl, kompakt = false }) {
  const selbst = situation('selbst');
  return (
    <div className={kompakt ? 'space-y-3' : 'rounded-2xl border bg-card p-5 shadow-sm'}>
      {!kompakt && (
        <div className="mb-4 flex items-start gap-2">
          <Sparkles className="mt-1 h-4 w-4 shrink-0 text-accent" />
          <div>
            <p className="font-display text-lg font-bold">Was brauchst du?</p>
            <p className="text-sm text-muted-foreground">Sag mir, was für eine Stunde es werden soll. Danach richte ich mich, und du kannst es jederzeit ändern.</p>
          </div>
        </div>
      )}
      {kompakt && <p className="text-sm font-semibold">Was brauchst du?</p>}
      <div className={kompakt ? 'space-y-3' : 'grid gap-4 md:grid-cols-3'}>
        {GRUPPEN.map(([g, name]) => (
          <div key={g} className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{name}</p>
            {SITUATIONEN.filter((s) => s.gruppe === g).map(({ k, icon: I, titel, satz }) => (
              <button key={k} onClick={() => onWahl(k)} data-situation={k}
                className="flex w-full items-start gap-2.5 rounded-xl border bg-background px-3 py-2 text-left transition hover:border-primary hover:bg-primary/5">
                <I className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="min-w-0">
                  <span className="block text-sm font-medium">{titel}</span>
                  <span className="block text-xs text-muted-foreground">{satz}</span>
                </span>
              </button>
            ))}
          </div>
        ))}
      </div>
      <button onClick={() => onWahl('selbst')} data-situation="selbst"
        className={`flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground ${kompakt ? '' : 'mt-4'}`}>
        <selbst.icon className="h-4 w-4" /> {selbst.titel}: {selbst.satz.toLowerCase()}
      </button>
    </div>
  );
}

/** Die gewählte Situation als kleines Schild mit „ändern“. */
export function SituationsSchild({ k, onAendern }) {
  const s = situation(k);
  if (!s) return null;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-2.5 py-1 text-xs">
      <s.icon className="h-3.5 w-3.5 text-primary" /> {s.titel}
      <button onClick={onAendern} className="text-muted-foreground underline-offset-2 hover:text-foreground hover:underline">ändern</button>
    </span>
  );
}
