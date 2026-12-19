import React from 'react';
import { CI_BOXEN } from '@/lib/folienCI';
import SozialSymbol from './SozialSymbol';
import BrainDumpNotizfeld from './BrainDumpNotizfeld';
import FreieSchreibflaeche from '@/components/foliendesigner/FreieSchreibflaeche';

export default function BrainDumpTablet({ folie: f, notizen, schreiben, striche, zeichnen }) {
  const modus = f.brain_dump_tablet;
  const aufgabe = ['abruf', 'abgleich', 'plenum', 'transfer'].includes(modus);
  return <div className="relative flex flex-1 flex-col gap-4 break-words" lang="de">
    <h2 className="text-[36px] font-bold leading-tight">{f.titel}</h2>
    {f.satz && <p className="text-[24px] leading-snug">{f.satz}</p>}
    {f.untertitel && <p className="text-[22px] text-muted-foreground">{f.untertitel}</p>}
    {modus === 'orientierung' && <ol className="grid grid-cols-3 items-stretch gap-4">
      {f.phasen?.map((phase, i) => <li key={phase.name} className="rounded-xl border bg-card p-4 text-card-foreground">
        <SozialSymbol form={phase.sozialform} />
        <h3 className="my-2 text-2xl font-semibold">{i + 1}. {phase.name}</h3>
        <p className="text-xl leading-snug">{phase.satz}</p>
      </li>)}
    </ol>}
    {aufgabe && <div className="rounded-xl border-2 px-5 py-3" style={{ background: CI_BOXEN.aufgabe.hg, borderColor: CI_BOXEN.aufgabe.rand, color: CI_BOXEN.aufgabe.text }}>
      {f.inhalt && <p className="whitespace-pre-line text-[22px] font-semibold leading-snug">{f.inhalt}</p>}
      {f.methodisch && <p className="mt-1 text-lg leading-snug">{f.methodisch}</p>}
      {f.punkte?.length > 0 && <ul className="list-disc space-y-1 pl-5 text-[22px]">{f.punkte.map((punkt, i) => <li key={i}>{punkt}</li>)}</ul>}
    </div>}
    {modus === 'abruf' && <div className="grid min-h-[180px] flex-1"><FreieSchreibflaeche titel="Meine ersten Notizen" striche={striche.abruf} onAendern={(wert) => zeichnen('abruf', wert)} /></div>}
    {['abgleich', 'plenum'].includes(modus) && <div className="grid min-h-[160px] flex-1 grid-cols-2 gap-4">
      <FreieSchreibflaeche titel="Meine ersten Notizen" striche={striche.abruf} statisch />
      <FreieSchreibflaeche titel="Meine Ergänzungen und Korrekturen" striche={striche.abgleich} statisch={modus === 'plenum'} onAendern={(wert) => zeichnen('abgleich', wert)} />
    </div>}
    {modus === 'transfer' && <BrainDumpNotizfeld titel="Meine Erklärung in einem Satz" wert={notizen.transfer} aendern={(text) => schreiben('transfer', text)} platzhalter="Eine Pfütze trocknet, weil …" />}
  </div>;
}