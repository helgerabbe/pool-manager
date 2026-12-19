import React from 'react';
import { CI_BOXEN } from '@/lib/folienCI';
import MindmapRaster from './MindmapRaster';

export default function BrainstormingTablet({ folie: f, stand, schreiben }) {
  const modus = f.brainstorming_tablet;
  const ideen = stand.ideen || [];
  const eins = (i, text) => schreiben('ideen', [0, 1, 2].map((j) => j === i ? text : ideen[j] || ''));
  const ast = (i, feld, text) => schreiben('aeste', [0, 1, 2].map((j) => j === i ? { ...stand.aeste?.[j], [feld]: text } : stand.aeste?.[j] || {}));
  return <div className="flex flex-1 flex-col gap-4 break-words" lang="de">
    <h2 className="text-[36px] font-bold leading-tight">{f.titel}</h2>
    <div className="rounded-xl border-2 px-5 py-3" style={{ background: CI_BOXEN.aufgabe.hg, borderColor: CI_BOXEN.aufgabe.rand, color: CI_BOXEN.aufgabe.text }}>
      <p className="text-2xl font-semibold leading-snug">{f.inhalt}</p>
      {f.methodisch && <p className="mt-1 text-lg leading-snug">{f.methodisch}</p>}
    </div>
    {['sammeln', 'sichten'].includes(modus) && <div className="grid grid-cols-3 gap-3">
      {[0, 1, 2].map((i) => <label key={i} className="min-w-0 space-y-1 rounded-xl border bg-card p-3 text-lg font-semibold">
        <span>Idee {i + 1}</span>
        <input className="w-full rounded-md border bg-background px-2 py-1 text-base font-normal" maxLength={24} value={ideen[i] || ''} placeholder="Kurzes Stichwort" onChange={(e) => eins(i, e.target.value)} />
      </label>)}
    </div>}
    {modus === 'ordnen' && <p className="text-lg text-muted-foreground">Meine Ideen: {ideen.filter(Boolean).join(' · ') || 'Noch keine Stichwörter notiert.'}</p>}
    {['ordnen', 'mindmap'].includes(modus) && <MindmapRaster zentrum={f.mindmap_zentrum} aeste={stand.aeste} setzen={modus === 'ordnen' ? ast : undefined} />}
    {modus === 'auswerten' && <label className="space-y-1 rounded-xl border bg-card p-3 text-lg font-semibold"><span>Mein sinnvollster nächster Schritt</span>
      <input className="w-full rounded-md border bg-background px-2 py-1 font-normal" maxLength={72} value={stand.schluss || ''} placeholder="Als Nächstes könnten wir …" onChange={(e) => schreiben('schluss', e.target.value)} />
    </label>}
  </div>;
}