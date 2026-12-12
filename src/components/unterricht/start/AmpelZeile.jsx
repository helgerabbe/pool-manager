import React from 'react';

const PUNKT = { rot: 'bg-red-500', gelb: 'bg-amber-400', gruen: 'bg-emerald-500' };
const TEXT = { rot: 'text-red-700', gelb: 'text-amber-700', gruen: 'text-emerald-700' };

/** Eine Ampelzeile der Einheitenkarte: Punkt, Bezeichnung, Stand in Worten. */
export default function AmpelZeile({ label, stand, erklaerung }) {
  return (
    <div className="flex items-center gap-2 text-xs" title={erklaerung}>
      <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${PUNKT[stand.ampel]}`} />
      <span className="w-36 shrink-0 text-muted-foreground">{label}</span>
      <span className={`min-w-0 truncate font-medium ${TEXT[stand.ampel]}`}>{stand.text}</span>
    </div>
  );
}