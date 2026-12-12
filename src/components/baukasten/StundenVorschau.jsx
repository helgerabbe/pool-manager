import React from 'react';
import { ChevronLeft, ChevronRight, X, Monitor, Tablet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FolieAnzeige from '@/components/aktivitaetengalerie/foliensatz/FolieAnzeige';

/**
 * Vorschau der ganzen Stunde (Etappe 6): ein Fenster, das alle Folien in Ablauf-Reihenfolge zeigt,
 * Tafel und Schülergerät nebeneinander. Pfeiltasten blättern, Esc schließt. Nichts wird gestartet oder gespeichert.
 */
export default function StundenVorschau({ bausteine, phasenfolge = [], kopf, onSchliessen }) {
  const folien = React.useMemo(() => bausteine.flatMap((b) => (b.folien || []).map((f, i) => ({ f, b, i, phase: phasenfolge.find((p) => p.id === b.phase_id)?.name }))), [bausteine, phasenfolge]);
  const [nr, setNr] = React.useState(0);
  React.useEffect(() => {
    const taste = (e) => {
      if (e.key === 'Escape') onSchliessen();
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); setNr((n) => Math.min(n + 1, folien.length - 1)); }
      if (e.key === 'ArrowLeft') setNr((n) => Math.max(n - 1, 0));
    };
    window.addEventListener('keydown', taste);
    return () => window.removeEventListener('keydown', taste);
  }, [folien.length, onSchliessen]);
  const akt = folien[Math.min(nr, folien.length - 1)];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-5">
      <div className="flex max-h-full w-full max-w-[1500px] flex-col gap-3 rounded-2xl bg-background p-4 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg font-bold">Vorschau der Stunde</p>
            <p className="truncate text-xs text-muted-foreground">{akt ? `Folie ${nr + 1} von ${folien.length} · ${akt.phase ? `${akt.phase} › ` : ''}${akt.b.titel || 'Karte'}` : 'Noch keine Folien'}</p>
          </div>
          <span className="text-xs text-muted-foreground">Pfeiltasten blättern</span>
          <button onClick={onSchliessen} title="Vorschau schließen" className="rounded p-1.5 text-muted-foreground hover:bg-muted"><X className="h-5 w-5" /></button>
        </div>
        {akt ? (
          <div className="grid min-h-0 grid-cols-[3fr_2fr] gap-4">
            <div><p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Monitor className="h-3.5 w-3.5" />Tafel</p><FolieAnzeige key={`l${nr}`} folie={akt.f} ansicht="lehrer" kopf={kopf} /></div>
            <div className="min-h-0 overflow-y-auto"><p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Tablet className="h-3.5 w-3.5" />Schülergerät</p><FolieAnzeige key={`s${nr}`} folie={akt.f} ansicht="schueler" kopf={kopf} /></div>
          </div>
        ) : <p className="py-16 text-center text-sm text-muted-foreground">Die Stunde hat noch keine Folien.</p>}
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled={nr <= 0} onClick={() => setNr(nr - 1)} className="gap-1"><ChevronLeft className="h-4 w-4" />Zurück</Button>
          <div className="flex min-w-0 flex-1 justify-center gap-1 overflow-hidden">
            {folien.map((x, i) => <button key={i} onClick={() => setNr(i)} title={x.b.titel} className={`h-2 shrink-0 rounded-full ${i === nr ? 'w-6 bg-primary' : 'w-2 bg-muted hover:bg-muted-foreground/40'}`} />)}
          </div>
          <Button variant="outline" size="sm" disabled={nr >= folien.length - 1} onClick={() => setNr(nr + 1)} className="gap-1">Weiter<ChevronRight className="h-4 w-4" /></Button>
          <Button size="sm" onClick={onSchliessen}>Schließen</Button>
        </div>
      </div>
    </div>
  );
}
