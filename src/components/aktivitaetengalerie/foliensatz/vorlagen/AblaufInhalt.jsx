import React from 'react';
import { Target } from 'lucide-react';
import { CI_BOXEN } from '@/lib/folienCI';

const m = CI_BOXEN.merksatz;

/** Stundenüberblick (Etappe 4): Thema, Ziel und die Schritte der Stunde, übernommen aus der Planung. */
export default function AblaufInhalt({ f }) {
  const schritte = (f.schritte || []).filter(Boolean).slice(0, 6);
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-5 pr-40">
      <h2 className="line-clamp-1 text-[40px] font-bold leading-tight">{f.titel || 'Unsere Stunde'}</h2>
      {f.ziel && (
        <div className="flex items-start gap-3 rounded-xl border-2 px-5 py-3" style={{ background: m.hg, borderColor: m.rand, borderLeft: `6px solid ${m.akzent}`, color: m.text }}>
          <Target className="mt-1 h-7 w-7 shrink-0" /><p className="line-clamp-2 text-[24px] font-semibold leading-snug">{f.ziel}</p>
        </div>
      )}
      {schritte.length
        ? <ol className="grid grid-cols-2 gap-x-8 gap-y-3">
            {schritte.map((s, i) => (
              <li key={i} className="flex items-center gap-3 text-[24px]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#3E5C8A] text-lg font-bold text-white">{i + 1}</span>
                <span className="line-clamp-1">{s}</span>
              </li>
            ))}
          </ol>
        : <p className="text-2xl text-[#9AA1AE]">Hier erscheint der Ablauf der Stunde aus deiner Planung.</p>}
    </div>
  );
}
