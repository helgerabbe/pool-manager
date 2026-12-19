import React from 'react';
import { PenLine, Undo2 } from 'lucide-react';

const LEER = [];
const punkt = (e, r) => [e.clientX - r.left, e.clientY - r.top].map((v, i) => Math.round(Math.min(1, Math.max(0, v / (i ? r.height : r.width))) * 1000));

/** Private Stifteingabe in normierten Koordinaten, unabhängig von der Folienskalierung. */
export default function FreieSchreibflaeche({ titel = 'Freie Schreibfläche', striche, onAendern, statisch = false }) {
  const [lokal, setLokal] = React.useState(LEER);
  const [entwurf, setEntwurf] = React.useState(null);
  const aktiv = React.useRef(null);
  const liste = striche ?? lokal;
  const setzen = onAendern || setLokal;
  const start = (e) => {
    if (statisch || aktiv.current || e.button !== 0 || e.pointerType === 'touch') return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = punkt(e, e.currentTarget.getBoundingClientRect());
    aktiv.current = { id: e.pointerId, pfad: `M${p.join(',')}l0.01,0` };
    setEntwurf(aktiv.current.pfad);
  };
  const ziehen = (e) => {
    if (aktiv.current?.id !== e.pointerId) return;
    const r = e.currentTarget.getBoundingClientRect();
    const events = e.nativeEvent.getCoalescedEvents?.() || [];
    aktiv.current.pfad += (events.length ? events : [e]).map((v) => `L${punkt(v, r).join(',')}`).join('');
    setEntwurf(aktiv.current.pfad);
  };
  const ende = (e) => {
    if (aktiv.current?.id !== e.pointerId) return;
    if (e.type === 'pointerup') { ziehen(e); setzen([...liste, aktiv.current.pfad]); }
    aktiv.current = null;
    setEntwurf(null);
  };
  return <div className="flex h-full min-h-0 w-full flex-col overflow-hidden rounded-xl border bg-card text-card-foreground">
    <div className="flex min-h-9 shrink-0 items-center justify-between gap-2 border-b px-3 py-1 text-sm font-semibold">
      <span className="flex min-w-0 items-center gap-2"><PenLine aria-hidden="true" className="size-4 shrink-0 text-primary" /><span className="truncate">{titel}</span></span>
      {!statisch && <button type="button" title="Letzten Strich rückgängig machen" aria-label="Letzten Strich rückgängig machen" disabled={!liste.length || !!entwurf} onClick={() => setzen(liste.slice(0, -1))} className="rounded p-1.5 hover:bg-muted disabled:opacity-40"><Undo2 className="size-4" /></button>}
    </div>
    <div className="relative min-h-0 flex-1">
      {!liste.length && !entwurf && <span className="pointer-events-none absolute inset-x-2 top-3 select-none text-center text-xs text-muted-foreground">{statisch ? 'Stichwörter und Skizzen' : 'Mit dem Stift schreiben oder skizzieren'}</span>}
      <svg aria-label={titel} role="img" className={`absolute inset-0 h-full w-full ${statisch ? '' : 'touch-none select-none cursor-crosshair'}`} viewBox="0 0 1000 1000" preserveAspectRatio="none" onPointerDown={start} onPointerMove={ziehen} onPointerUp={ende} onPointerCancel={ende} onLostPointerCapture={ende}>
        <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{[...liste, ...(entwurf ? [entwurf] : [])].map((d, i) => <path key={i} d={d} vectorEffect="non-scaling-stroke" />)}</g>
      </svg>
    </div>
  </div>;
}