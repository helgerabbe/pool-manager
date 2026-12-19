import React from 'react';
import { CI_BOXEN } from '@/lib/folienCI';

export default function MindmapRaster({ zentrum, aeste = [], setzen }) {
  return <div className="relative grid w-full grid-cols-3 grid-rows-[auto_auto_auto] gap-x-5" aria-label="Mindmap">
    <div className="col-start-2 flex min-w-0 items-center justify-center rounded-full border-2 px-4 py-2 text-center text-xl font-semibold" style={{ background: CI_BOXEN.aufgabe.hg, borderColor: CI_BOXEN.aufgabe.rand }}>{zentrum}</div>
    <div aria-hidden="true" className="col-span-3 grid h-10 grid-cols-3 gap-x-5 text-border">
      <svg viewBox="0 0 900 40" preserveAspectRatio="none" className="col-span-3 h-full w-full"><path d="M450 0V40 M450 5L150 40 M450 5L750 40" stroke="currentColor" strokeWidth="3" fill="none" /></svg>
    </div>
    {[0, 1, 2].map((i) => <div key={i} className="min-w-0 space-y-1 rounded-xl border bg-card px-3 py-2 text-center text-card-foreground">
      {setzen ? <>
        <input aria-label={`Oberbegriff für Ast ${i + 1}`} placeholder={`Oberbegriff ${i + 1}`} maxLength={22} className="w-full rounded-md border bg-background px-2 py-1 text-center text-lg font-semibold" value={aeste[i]?.name || ''} onChange={(e) => setzen(i, 'name', e.target.value)} />
        <input aria-label={`Stichwörter für Ast ${i + 1}`} placeholder="Ideen / Stichwörter" maxLength={42} className="w-full rounded-md border bg-background px-2 py-1 text-center text-base" value={aeste[i]?.ideen || ''} onChange={(e) => setzen(i, 'ideen', e.target.value)} />
      </> : <>
        <p className="break-words text-lg font-semibold">{aeste[i]?.name || `Ast ${i + 1}`}</p>
        <p className="break-words text-base">{aeste[i]?.ideen || 'Noch keine Stichwörter'}</p>
      </>}
    </div>)}
  </div>;
}