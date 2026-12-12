import React from 'react';
import { ChevronLeft, ChevronRight, Monitor, Tablet, Pencil, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FolieAnzeige from '@/components/aktivitaetengalerie/foliensatz/FolieAnzeige';
import { folienName } from '@/lib/stundenbaukasten';

/**
 * Großansicht (Etappe 6, Konzept „Benutzeroberfläche“): ein Fenster ohne Aufgabe. Die angeklickte Folie groß ansehen,
 * mit den Pfeiltasten durch die Folien der Karte blättern; „Bearbeiten“ öffnet die Schublade an dieser Folie, „OK“ schließt.
 */
export default function Grossansicht({ b, start = 0, kopf, onBearbeiten, onSchliessen }) {
  const folien = b?.folien || [];
  const [nr, setNr] = React.useState(start);
  const [ansicht, setAnsicht] = React.useState('lehrer');
  React.useEffect(() => { setNr(start); }, [b?.id, start]);
  React.useEffect(() => {
    const taste = (e) => {
      if (e.key === 'Escape') onSchliessen();
      if (e.key === 'ArrowRight') setNr((n) => Math.min(n + 1, folien.length - 1));
      if (e.key === 'ArrowLeft') setNr((n) => Math.max(n - 1, 0));
    };
    window.addEventListener('keydown', taste);
    return () => window.removeEventListener('keydown', taste);
  }, [folien.length, onSchliessen]);
  if (!b || !folien.length) return null;
  const i = Math.min(nr, folien.length - 1);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6" onClick={onSchliessen}>
      <div className="flex max-h-full w-full max-w-5xl flex-col gap-3 rounded-2xl bg-background p-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate font-display font-bold">{b.titel || 'Karte'}</p>
            <p className="truncate text-xs text-muted-foreground">Folie {i + 1} von {folien.length} · {folienName(folien[i])}</p>
          </div>
          <div className="flex rounded-lg border p-0.5 text-xs">
            {[['lehrer', 'Tafel', Monitor], ['schueler', 'Schülergerät', Tablet]].map(([k, l, Icon]) => (
              <button key={k} onClick={() => setAnsicht(k)} className={`flex items-center gap-1 rounded-md px-2 py-1 ${ansicht === k ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}><Icon className="h-3.5 w-3.5" />{l}</button>
            ))}
          </div>
          <button onClick={onSchliessen} title="Schließen" className="rounded p-1.5 text-muted-foreground hover:bg-muted"><X className="h-5 w-5" /></button>
        </div>
        <div className="relative">
          <FolieAnzeige key={`${folien[i].id}${ansicht}`} folie={folien[i]} ansicht={ansicht} kopf={kopf} />
          {i > 0 && <button onClick={() => setNr(i - 1)} title="Vorige Folie" className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/90 p-2 shadow hover:bg-background"><ChevronLeft className="h-5 w-5" /></button>}
          {i < folien.length - 1 && <button onClick={() => setNr(i + 1)} title="Nächste Folie" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/90 p-2 shadow hover:bg-background"><ChevronRight className="h-5 w-5" /></button>}
        </div>
        <div className="flex items-center gap-2">
          {folien.length > 1 && <div className="flex gap-1">{folien.map((f, j) => <button key={f.id || j} onClick={() => setNr(j)} title={folienName(f)} className={`h-2 w-6 rounded-full ${j === i ? 'bg-primary' : 'bg-muted hover:bg-muted-foreground/30'}`} />)}</div>}
          <div className="ml-auto flex gap-2">
            <Button variant="outline" onClick={() => onBearbeiten(i)} className="gap-1"><Pencil className="h-4 w-4" />Bearbeiten</Button>
            <Button onClick={onSchliessen}>OK</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
