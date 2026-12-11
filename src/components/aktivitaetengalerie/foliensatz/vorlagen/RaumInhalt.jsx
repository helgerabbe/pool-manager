import React from 'react';
import { AUFSTELLUNGEN, BILDUNG } from '@/lib/regieFolien';

const FARBEN = ['#F7D9CA', '#CCE3FD', '#CAECC8', '#F9DCA4', '#E4DEFF', '#FBD6E5', '#BFEEE5', '#E0E0E0'];
const LINIE = '#3E5C8A';
const STUHL = '#5B4E8C';

const Stuhl = ({ x, y, leer, blass }) => (
  <circle cx={x} cy={y} r={9} fill={leer ? 'white' : blass ? '#C9C3E0' : STUHL} stroke={STUHL} strokeWidth={2} strokeDasharray={leer ? '4 3' : undefined} />
);
const kreis = (n, r, cx = 260, cy = 220, ab = 0) => Array.from({ length: n }, (_, i) => {
  const w = ab + (i / n) * Math.PI * 2;
  return [cx + r * Math.cos(w), cy + r * Math.sin(w)];
});

function Skizze({ f }) {
  const n = Math.max(1, Math.min(8, Number(f.gruppen) || 4));
  const a = f.aufstellung || 'tische';
  let inhalt = null;
  if (a === 'tische') {
    const sp = n <= 4 ? 2 : n <= 6 ? 3 : 4;
    const zeilen = Math.ceil(n / sp);
    inhalt = Array.from({ length: n }, (_, i) => {
      const x = 70 + ((i % sp) + 0.5) * (380 / sp);
      const y = 95 + (Math.floor(i / sp) + 0.5) * (250 / zeilen);
      return (
        <g key={i}>
          {[[-34, -40], [34, -40], [-34, 40], [34, 40]].map(([dx, dy], k) => <Stuhl key={k} x={x + dx} y={y + dy} />)}
          <rect x={x - 48} y={y - 26} width={96} height={52} rx={10} fill={FARBEN[i]} stroke={LINIE} strokeWidth={2} />
          <text x={x} y={y + 9} textAnchor="middle" fontSize={26} fontWeight={700} fill="#1F2A44">{i + 1}</text>
        </g>
      );
    });
  } else if (a === 'kreis') {
    inhalt = kreis(16, 125).map(([x, y], i) => <Stuhl key={i} x={x} y={y} />);
  } else if (a === 'innenaussen') {
    const innen = kreis(8, 65); const aussen = kreis(8, 125);
    inhalt = <>
      {innen.map(([x, y], i) => <line key={`l${i}`} x1={x} y1={y} x2={aussen[i][0]} y2={aussen[i][1]} stroke="#C9CED8" strokeWidth={2} strokeDasharray="4 4" />)}
      {innen.map(([x, y], i) => <Stuhl key={`i${i}`} x={x} y={y} />)}
      {aussen.map(([x, y], i) => <Stuhl key={`a${i}`} x={x} y={y} blass />)}
      <path d="M 400 120 A 160 160 0 0 1 420 230" fill="none" stroke={LINIE} strokeWidth={3} markerEnd="url(#pfeil)" />
    </>;
  } else if (a === 'fishbowl') {
    inhalt = <>
      {kreis(5, 55, 260, 220, -Math.PI / 2).map(([x, y], i) => <Stuhl key={`i${i}`} x={x} y={y} leer={i === 0} />)}
      {kreis(14, 135).map(([x, y], i) => <Stuhl key={`a${i}`} x={x} y={y} blass />)}
      <circle cx={260} cy={220} r={88} fill="none" stroke="#3E8A7A" strokeWidth={2} strokeDasharray="6 5" />
    </>;
  } else if (a === 'podium') {
    inhalt = <>
      <rect x={150} y={80} width={220} height={44} rx={10} fill={FARBEN[1]} stroke={LINIE} strokeWidth={2} />
      {[180, 233, 286, 339].map((x, i) => <Stuhl key={`p${i}`} x={x} y={142} />)}
      {[210, 255, 300].map((y, r) => [90, 155, 220, 300, 365, 430].map((x, i) => <Stuhl key={`${r}${i}`} x={x} y={y + 25} blass />))}
    </>;
  } else if (a === 'linie') {
    inhalt = <>
      <line x1={60} y1={220} x2={460} y2={220} stroke={LINIE} strokeWidth={5} markerStart="url(#pfeil2)" markerEnd="url(#pfeil)" />
      {[95, 150, 175, 240, 300, 330, 410].map((x, i) => <Stuhl key={i} x={x} y={190 - (i % 2) * 20} />)}
      <text x={60} y={265} fontSize={18} fill="#1F2A44">stimme zu</text>
      <text x={460} y={265} fontSize={18} textAnchor="end" fill="#1F2A44">stimme nicht zu</text>
    </>;
  } else if (a === 'ecken') {
    inhalt = [[40, 70], [400, 70], [40, 290], [400, 290]].map(([x, y], i) => (
      <g key={i}>
        <rect x={x} y={y} width={80} height={60} rx={10} fill={FARBEN[i]} stroke={LINIE} strokeWidth={2} />
        <text x={x + 40} y={y + 40} textAnchor="middle" fontSize={28} fontWeight={700} fill="#1F2A44">{'ABCD'[i]}</text>
      </g>
    ));
  } else if (a === 'staende') {
    const orte = [[60, 90], [380, 90], [60, 300], [380, 300], [220, 90], [220, 300], [60, 195], [380, 195]];
    inhalt = <>
      <ellipse cx={260} cy={215} rx={110} ry={70} fill="none" stroke={LINIE} strokeWidth={3} strokeDasharray="8 6" markerEnd="url(#pfeil)" />
      {orte.slice(0, n).map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y - 22} width={80} height={44} rx={8} fill={FARBEN[i]} stroke={LINIE} strokeWidth={2} />
          <text x={x + 40} y={y + 8} textAnchor="middle" fontSize={22} fontWeight={700} fill="#1F2A44">{i + 1}</text>
        </g>
      ))}
    </>;
  }
  return (
    <svg viewBox="0 0 520 400" className="h-full w-auto">
      <defs>
        <marker id="pfeil" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill={LINIE} /></marker>
        <marker id="pfeil2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill={LINIE} /></marker>
      </defs>
      <rect x={4} y={4} width={512} height={392} rx={18} fill="white" stroke="#C9CED8" strokeWidth={3} />
      <rect x={150} y={14} width={220} height={22} rx={6} fill="#24553A" />
      <text x={260} y={31} textAnchor="middle" fontSize={15} fill="white">Tafel</text>
      {inhalt}
    </svg>
  );
}

/** Regiefolie „Raum, Gruppen und Rollen“ (Etappe 4): Raumskizze links, Aufstellung, Gruppen und Rollen rechts. */
export default function RaumInhalt({ f }) {
  const a = AUFSTELLUNGEN[f.aufstellung] || AUFSTELLUNGEN.tische;
  const mitGruppen = ['tische', 'staende'].includes(f.aufstellung || 'tische') && Number(f.gruppen) > 0;
  const rollen = (f.rollen || []).filter(Boolean).slice(0, 4);
  return (
    <div className="flex min-h-0 flex-1 items-center gap-10 pr-6">
      <div className="h-[400px] shrink-0"><Skizze f={f} /></div>
      <div className="flex min-w-0 flex-col gap-4">
        <span className="text-lg font-semibold uppercase tracking-wide text-[#5B4E8C]">{a.name}</span>
        <h2 className="line-clamp-2 text-[40px] font-bold leading-tight">{f.titel || 'So arbeiten wir'}</h2>
        <p className="line-clamp-3 text-[24px] leading-snug">{a.satz}</p>
        {mitGruppen && <p className="text-[22px] font-semibold text-[#3E5C8A]">{f.gruppen} Gruppen · {BILDUNG[f.bildung] || BILDUNG.tisch}</p>}
        {rollen.length > 0 && (
          <div>
            <p className="mb-2 text-base text-[#6A7181]">Rollen in jeder Gruppe</p>
            <div className="flex flex-wrap gap-2">{rollen.map((r, i) => <span key={i} className="rounded-full px-4 py-1.5 text-[20px] font-semibold" style={{ background: FARBEN[i + 4] }}>{r}</span>)}</div>
          </div>
        )}
      </div>
    </div>
  );
}
