import React from 'react';
import { base44 } from '@/api/base44Client';
import UebungRahmen from './UebungRahmen';

/** Schülergerät-Vorschau einer Karte mit Übung (Etappe 5): die erste Seite (bzw. die gewählte) der verknüpften Übung. */
export default function UebungVorschau({ id, stand }) {
  const [u, setU] = React.useState(null);
  const [nr, setNr] = React.useState(0);
  React.useEffect(() => { base44.entities.Uebung.get(id).then(setU).catch(() => setU(null)); }, [id, stand]);
  if (!u) return <div className="flex aspect-video items-center justify-center rounded-xl border text-xs text-muted-foreground">Übung wird geladen …</div>;
  const seiten = u.seiten || [];
  return (
    <div className="space-y-1.5">
      {seiten.length > 1 && (
        <div className="flex flex-wrap gap-1">
          {seiten.map((s, i) => <button key={s.id} onClick={() => setNr(i)} className={`rounded-full border px-2 py-0.5 text-[11px] ${i === nr ? 'border-primary bg-primary text-primary-foreground' : 'text-muted-foreground'}`}>{s.name}</button>)}
        </div>
      )}
      <div className="aspect-[4/3]"><UebungRahmen seite={seiten[nr]} neustart={`${nr}${stand || ''}`} schueler={{ name: 'Vorschau', gruppe: seiten[nr]?.fuer || '' }} /></div>
    </div>
  );
}
