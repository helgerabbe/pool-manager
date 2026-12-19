import React from 'react';
import { CI_ERGEBNIS, CI_INTERAKTIV, CI_TEXTFELD } from '@/lib/folienCI';

export default function AbstimmungsVergleich({ runden, optionen }) {
  return <div className="grid gap-3 sm:grid-cols-2">
    {runden.map(({ titel, stimmen, anteile }) => <div key={titel} className="space-y-3 border p-3 text-sm" style={{ background: CI_TEXTFELD.hg, borderColor: CI_TEXTFELD.rand, borderRadius: CI_TEXTFELD.ecke }}>
      <p className="font-semibold">{titel} <span className="text-xs font-normal text-muted-foreground">· {stimmen} Stimmen</span></p>
      {optionen.map((option, i) => <div key={option} className="space-y-1">
        <p className="flex justify-between gap-2"><span>{option}</span><strong className="tabular-nums">{anteile[i]} %</strong></p>
        <div aria-hidden="true" className="h-2 rounded-full" style={{ background: CI_INTERAKTIV.ablage.hg }}><div className="h-full rounded-full" style={{ width: `${anteile[i]}%`, background: CI_ERGEBNIS.reihe[i % CI_ERGEBNIS.reihe.length] }} /></div>
      </div>)}
      <div aria-hidden="true" className="flex justify-between text-xs text-muted-foreground"><span>0 %</span><span>100 %</span></div>
    </div>)}
  </div>;
}