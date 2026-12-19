import React, { useState } from 'react';
import { METHODEN_LAYOUT } from '@/lib/methodenLayoutKonzept';
import MethodenLayoutSkizze from './MethodenLayoutSkizze';
import { Button } from '@/components/ui/button';

export default function MethodenLayoutKonzept() {
  const [id, setId] = useState(METHODEN_LAYOUT[0].id);
  const muster = METHODEN_LAYOUT.find((option) => option.id === id);
  return <section aria-labelledby="methoden-layout-titel" className="w-full max-w-4xl space-y-4 rounded-xl border bg-card p-4 text-left">
    <div className="space-y-1">
      <h3 id="methoden-layout-titel" className="font-display text-base font-semibold">Ergänzungen aus der Methoden-Stichprobe</h3>
      <p className="text-sm text-muted-foreground">Vier wiederverwendbare Bausteine, keine Sonderlayouts pro Methode. Kopfleiste, optionales Lernfunktionszeichen, Statuszone und Steuerung bleiben an ihren bekannten Plätzen. Nur der Inhaltsbereich ändert sich. Die Skizzen zeigen den Gestaltungsstandard, keine Live-Funktionen.</p>
    </div>
    <div className="flex flex-wrap gap-2" role="group" aria-label="Methode auswählen">
      {METHODEN_LAYOUT.map((option) => <Button key={option.id} type="button" size="sm" variant={option.id === id ? 'default' : 'outline'} aria-pressed={option.id === id} onClick={() => setId(option.id)}>{option.name}</Button>)}
    </div>
    <h4 className="text-sm font-semibold">{muster.baustein}</h4>
    <div className="grid items-start gap-4 md:grid-cols-2"><MethodenLayoutSkizze muster={muster} /><MethodenLayoutSkizze muster={muster} tablet /></div>
    <dl className="space-y-2 text-sm">
      {[['Tafel', muster.tafel], ['Tablet', muster.tablet], ['Ablauf und Freigabe', muster.wechsel]].map(([label, text]) => <div key={label}><dt className="inline font-semibold">{label}: </dt><dd className="inline text-muted-foreground">{text}</dd></div>)}
    </dl>
  </section>;
}