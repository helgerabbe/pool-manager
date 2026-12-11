import React from 'react';
import { Shuffle, RotateCcw } from 'lucide-react';
import { ZIEHUNGEN } from '@/lib/regieFolien';

const PUNKTE = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const Wuerfel = ({ zahl }) => (
  <div className="grid h-48 w-48 grid-cols-3 grid-rows-3 gap-2 rounded-[32px] border-4 border-[#1F2A44] bg-white p-6 shadow-lg">
    {Array.from({ length: 9 }, (_, i) => <span key={i} className={`m-auto h-8 w-8 rounded-full ${PUNKTE[zahl]?.includes(i) ? 'bg-[#1F2A44]' : ''}`} />)}
  </div>
);

/** Was gezogen werden kann: Würfel 1–6, Nummern 1–bis, sonst die eingetragenen Zettel, Begriffe oder Namen. */
export function zufallsTopf(f) {
  if (f.ziehung === 'wuerfel') return [1, 2, 3, 4, 5, 6];
  const eintraege = (f.eintraege || []).map((e) => String(e).trim()).filter(Boolean);
  if (f.ziehung !== 'zahl' && eintraege.length) return eintraege;
  return Array.from({ length: Math.max(2, Math.min(99, Number(f.bis) || 28)) }, (_, i) => i + 1);
}

/**
 * Regiefolie „Zufall“ (Etappe 4): Die Lehrkraft zieht an der Tafel. Ohne Zurücklegen (außer beim Würfel),
 * bis der Topf leer ist; „Neu mischen“ beginnt von vorn. passiv = Schülergerät, nur Anzeige.
 */
export default function ZufallInhalt({ f, passiv }) {
  const topf = zufallsTopf(f);
  const wuerfel = f.ziehung === 'wuerfel';
  const art = ZIEHUNGEN[f.ziehung] || ZIEHUNGEN.zahl;
  const [gezogen, setGezogen] = React.useState([]);
  const [aktuell, setAktuell] = React.useState(null);
  const [rollt, setRollt] = React.useState(false);
  const uebrig = wuerfel ? topf : topf.filter((x) => !gezogen.includes(x));
  const leer = !uebrig.length;
  const zufall = (l) => l[Math.floor(Math.random() * l.length)];

  const ziehen = () => {
    if (rollt || leer) return;
    setRollt(true);
    const t = setInterval(() => setAktuell(zufall(topf)), 70);
    setTimeout(() => {
      clearInterval(t);
      const z = zufall(uebrig);
      setAktuell(z); setRollt(false);
      if (!wuerfel) setGezogen((g) => [...g, z]);
    }, 1200);
  };
  const mischen = () => { setGezogen([]); setAktuell(null); };

  return (
    <div className="flex min-h-0 flex-1 items-center gap-10 pr-6">
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <span className="text-lg font-semibold uppercase tracking-wide text-[#5B4E8C]">Zufall · {art.name}</span>
        <h2 className="line-clamp-2 text-[40px] font-bold leading-tight">{f.titel || art.frage}</h2>
        {!passiv && (
          <div className="flex items-center gap-3">
            <button onClick={ziehen} disabled={rollt || leer} className="flex items-center gap-2 rounded-xl bg-[#2A4074] px-6 py-3 text-xl font-semibold text-white disabled:opacity-40"><Shuffle className="h-6 w-6" />{wuerfel ? 'Würfeln' : 'Ziehen'}</button>
            {!wuerfel && gezogen.length > 0 && <button onClick={mischen} className="flex items-center gap-2 rounded-xl border-2 border-[#2A4074] px-4 py-2.5 text-lg font-semibold text-[#2A4074]"><RotateCcw className="h-5 w-5" />Neu mischen</button>}
          </div>
        )}
        {!wuerfel && gezogen.length > 0 && (
          <div>
            <p className="mb-1.5 text-base text-[#6A7181]">Schon gezogen ({gezogen.length} von {topf.length})</p>
            <div className="flex max-h-24 flex-wrap gap-1.5 overflow-hidden">{gezogen.map((g, i) => <span key={i} className="rounded-full bg-[#E4E7EC] px-3 py-1 text-lg">{g}</span>)}</div>
          </div>
        )}
        {leer && !passiv && <p className="text-lg text-[#8A2A1C]">Alle sind gezogen. „Neu mischen“ beginnt von vorn.</p>}
      </div>
      <div className="flex h-[340px] w-[400px] shrink-0 items-center justify-center rounded-[36px] bg-[#F3F0FA]">
        {wuerfel
          ? <div className={rollt ? 'animate-bounce' : ''}><Wuerfel zahl={aktuell || 6} /></div>
          : <div className={`flex min-h-[180px] w-[320px] items-center justify-center rounded-3xl border-4 border-[#5B4E8C] bg-white px-6 text-center shadow-lg ${rollt ? 'rotate-2 scale-95' : ''} transition-transform`}>
              <span className={`font-bold leading-tight text-[#1F2A44] ${String(aktuell ?? '?').length > 12 ? 'text-[36px]' : 'text-[72px]'}`}>{aktuell ?? '?'}</span>
            </div>}
      </div>
    </div>
  );
}
