import React from 'react';
import { Play, Pause, SkipForward, RefreshCw, RotateCcw, Bell } from 'lucide-react';
import { CI_BOXEN } from '@/lib/folienCI';
import { wechselsignal } from '@/lib/regieFolien';

const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const auf = CI_BOXEN.aufgabe;

/**
 * Regiefolie „Runden und Timer“ (Etappe 4): Runde x von n, Countdown je Runde, Wechselsignal (Ton und Banner).
 * Die Lehrkraft schaltet mit „Nächste Runde“ weiter; passiv = Schülergerät, nur Anzeige.
 */
export default function RundenInhalt({ f, passiv }) {
  const n = Math.max(1, Math.min(12, Number(f.runden) || 3));
  const sek = Math.max(1, Number(f.rundenzeit) || 3) * 60;
  const [runde, setRunde] = React.useState(1);
  const [rest, setRest] = React.useState(sek);
  const [laeuft, setLaeuft] = React.useState(false);
  const [signal, setSignal] = React.useState(false);
  const fertig = runde > n;

  React.useEffect(() => { setRest(sek); }, [sek]);
  React.useEffect(() => {
    if (!laeuft) return;
    const t = setInterval(() => setRest((r) => Math.max(0, r - 1)), 1000);
    return () => clearInterval(t);
  }, [laeuft]);
  // Zeit abgelaufen: anhalten, Wechselsignal (Ton und Banner).
  React.useEffect(() => {
    if (rest > 0 || !laeuft) return;
    setLaeuft(false); setSignal(true); wechselsignal();
  }, [rest, laeuft]);
  React.useEffect(() => { if (!signal) return; const t = setTimeout(() => setSignal(false), 4000); return () => clearTimeout(t); }, [signal]);

  const weiter = () => {
    wechselsignal();
    setSignal(false);
    if (runde >= n) { setRunde(n + 1); setLaeuft(false); return; }
    setRunde(runde + 1); setRest(sek); setLaeuft(true);
  };
  const neu = () => { setRunde(1); setRest(sek); setLaeuft(false); setSignal(false); };
  const frage = (f.fragen || []).filter(Boolean)[Math.min(runde, n) - 1];
  const anteil = rest / sek;

  return (
    <div className="relative flex min-h-0 flex-1 items-center gap-10 pr-6">
      <div className="flex min-w-0 flex-1 flex-col gap-5">
        <h2 className="line-clamp-1 text-[40px] font-bold leading-tight">{f.titel || 'Runde für Runde'}</h2>
        <div className="flex items-center gap-4">
          <span className="text-[34px] font-bold text-[#3E5C8A]">{fertig ? 'Alle Runden geschafft' : `Runde ${runde} von ${n}`}</span>
          <div className="flex gap-1.5">{Array.from({ length: n }, (_, i) => <span key={i} className="h-3.5 w-3.5 rounded-full" style={{ background: fertig || i < runde - 1 ? '#3E5C8A' : i === runde - 1 ? '#8FB0E0' : '#DCDFE4' }} />)}</div>
        </div>
        {frage && !fertig && (
          <div className="rounded-xl border-2 px-6 py-4" style={{ background: auf.hg, borderColor: auf.rand, borderLeft: `6px solid ${auf.akzent}`, color: auf.text }}>
            <p className="line-clamp-2 text-[28px] font-semibold leading-snug">{frage}</p>
          </div>
        )}
        {f.wechsel && <p className="flex items-center gap-3 text-[22px] text-[#24553A]"><RefreshCw className="h-6 w-6 shrink-0" /><span className="line-clamp-2">{f.wechsel}</span></p>}
      </div>
      <div className="flex shrink-0 flex-col items-center gap-4">
        <div className="relative flex h-56 w-56 items-center justify-center rounded-full" style={{ background: `conic-gradient(${rest === 0 ? '#C0392B' : '#3E5C8A'} ${anteil * 360}deg, #E4E7EC 0deg)` }}>
          <div className="flex h-44 w-44 flex-col items-center justify-center rounded-full bg-white">
            <span className="text-[52px] font-bold tabular-nums">{fmt(rest)}</span>
            <span className="text-base text-[#6A7181]">je Runde {Math.round(sek / 60)} Min.</span>
          </div>
        </div>
        {!passiv && (
          <div className="flex items-center gap-2">
            {!fertig && <button onClick={() => rest > 0 && setLaeuft(!laeuft)} title={laeuft ? 'Anhalten' : 'Starten'} className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E4E7EC] text-[#1F2A44]">{laeuft ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}</button>}
            {!fertig
              ? <button onClick={weiter} className="flex items-center gap-2 rounded-xl bg-[#2A4074] px-5 py-3 text-lg font-semibold text-white"><SkipForward className="h-5 w-5" />{runde >= n ? 'Beenden' : 'Nächste Runde'}</button>
              : <button onClick={neu} className="flex items-center gap-2 rounded-xl border-2 border-[#2A4074] px-5 py-3 text-lg font-semibold text-[#2A4074]"><RotateCcw className="h-5 w-5" />Von vorn</button>}
          </div>
        )}
      </div>
      {signal && (
        <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 animate-pulse items-center justify-center gap-4 rounded-2xl bg-[#F9DCA4] py-6 text-[44px] font-bold text-[#7A4A00] shadow-xl">
          <Bell className="h-12 w-12" />Wechseln!
        </div>
      )}
    </div>
  );
}
