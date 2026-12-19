import React from 'react';
import { ListChecks } from 'lucide-react';
import { CI_EINGABE, CI_TEXTFELD } from '@/lib/folienCI';

export default function KriterienRueckmeldung({ kriterien, felder, onAendern }) {
  return <div className="space-y-3 rounded-xl border p-3 text-sm" style={{ background: CI_TEXTFELD.hg, borderColor: CI_TEXTFELD.rand, color: CI_EINGABE.feld.text }}>
    <div className="space-y-1">
      <p className="flex items-center gap-2 font-semibold"><ListChecks className="h-4 w-4" aria-hidden="true" />Kriterien</p>
      <ul className="list-disc space-y-0.5 pl-5">{kriterien.map((text) => <li key={text}>{text}</li>)}</ul>
    </div>
    <div className="grid gap-3 sm:grid-cols-2">{felder.map(({ id, label, wert }) => <label key={id} className="space-y-1">
      <span className="block text-xs font-semibold" style={{ color: CI_EINGABE.label.text }}>{label}</span>
      <textarea rows={2} value={wert} readOnly={!onAendern} onChange={onAendern ? (event) => onAendern(id, event.target.value) : undefined} className="block w-full resize-none rounded-lg border px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-ring" style={{ background: CI_EINGABE.feld.hg, color: CI_EINGABE.feld.text, borderColor: CI_EINGABE.feld.rand }} />
    </label>)}</div>
  </div>;
}