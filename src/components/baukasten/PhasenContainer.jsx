import React from 'react';
import { Droppable } from '@hello-pangea/dnd';
import { ArrowDown, ArrowUp, Clock, Plus, Trash2 } from 'lucide-react';
import { PHASEN_KATALOG, summeMinuten } from '@/lib/stundenbaukasten';

/**
 * Ein Phasen-Container der Arbeitsfläche (2026-12-09): frei benennbar, darf leer sein.
 * Nimmt Bausteine per Ziehen auf; die Bausteine selbst rendert der Aufrufer (children).
 */
export default function PhasenContainer({ phase, nr, anzahl, bausteine, fokussiert, onFokus, onName, onHoch, onRunter, onEntfernen, onLeerHinzu, children }) {
  const [wert, setWert] = React.useState(phase.name || '');
  React.useEffect(() => setWert(phase.name || ''), [phase.name]);
  const minuten = summeMinuten(bausteine);
  return (
    // Klick in die Phase setzt den Fokus des Assistenten auf sie (Klicks auf Karten öffnen diese ohnehin).
    <section onMouseDown={onFokus} className={`rounded-2xl border bg-muted/30 p-3 transition ${fokussiert ? 'border-accent ring-2 ring-accent/30' : ''}`}>
      <header className="mb-2 flex items-center gap-2 px-1">
        <input value={wert} onChange={(e) => setWert(e.target.value)} list="phasen-katalog"
          onBlur={() => wert.trim() !== (phase.name || '') && onName(wert.trim())}
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
          placeholder={`Phase ${nr} benennen …`}
          className="min-w-0 flex-1 rounded bg-transparent px-1 font-display text-sm font-bold uppercase tracking-wider text-foreground outline-none placeholder:normal-case placeholder:font-normal placeholder:tracking-normal placeholder:text-muted-foreground/60 hover:bg-muted focus:bg-muted" />
        {minuten > 0 && <span className="flex items-center gap-1 text-xs text-muted-foreground"><Clock className="h-3 w-3" /> {minuten} Min.</span>}
        <button onClick={onLeerHinzu} title="Freie Karte in diese Phase legen" className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"><Plus className="h-4 w-4" /></button>
        <button onClick={onHoch} disabled={nr === 1} title="Phase nach oben" className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30"><ArrowUp className="h-4 w-4" /></button>
        <button onClick={onRunter} disabled={nr === anzahl} title="Phase nach unten" className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30"><ArrowDown className="h-4 w-4" /></button>
        <button onClick={onEntfernen} disabled={anzahl === 1} title="Phase auflösen" className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-destructive disabled:opacity-30"><Trash2 className="h-4 w-4" /></button>
      </header>
      <Droppable droppableId={`phase:${phase.id}`} type="baustein">
        {(p, s) => (
          <div ref={p.innerRef} {...p.droppableProps} className={`min-h-[3.5rem] space-y-2 rounded-xl transition ${s.isDraggingOver ? 'bg-primary/5 ring-2 ring-primary/30' : ''}`}>
            {children}
            {!bausteine.length && !s.isDraggingOver && (
              <button onClick={onLeerHinzu} className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed p-4 text-xs text-muted-foreground hover:border-primary hover:text-foreground">
                Leere Phase: Baustein hierher ziehen oder <span className="font-medium underline">freie Karte anlegen</span>
              </button>
            )}
            {p.placeholder}
          </div>
        )}
      </Droppable>
      {nr === 1 && <datalist id="phasen-katalog">{PHASEN_KATALOG.map((n) => <option key={n} value={n} />)}</datalist>}
    </section>
  );
}
