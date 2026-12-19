import React from 'react';

export default function BrainDumpNotizfeld({ titel, wert, aendern, platzhalter }) {
  return <label className="flex min-h-[156px] min-w-0 flex-1 flex-col gap-2 rounded-xl border bg-card p-4 text-card-foreground focus-within:ring-2 focus-within:ring-ring">
    <span className="text-lg font-semibold">{titel}</span>
    <textarea rows={3} className="min-h-0 w-full flex-1 resize-none bg-transparent text-xl leading-snug outline-none" readOnly={!aendern} value={wert || ''} onChange={aendern && ((e) => aendern(e.target.value))} placeholder={platzhalter} />
  </label>;
}