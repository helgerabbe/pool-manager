import React from 'react';
import { LERN_FUNKTIONSKATALOG } from '@/lib/lernFunktionen';

export default function LernFunktionsFeld({ folie, onAendern }) {
  const funktion = LERN_FUNKTIONSKATALOG.some(([id]) => id === folie.lernfunktion) ? folie.lernfunktion : '';
  return <div className="flex flex-wrap items-center gap-2 text-xs">
    <label className="flex items-center gap-2 font-medium">Lernfunktion
      <select className="h-8 max-w-full rounded-md border bg-background px-2" value={funktion} onChange={(e) => {
        const lernfunktion = e.target.value;
        onAendern({ lernfunktion, ...(lernfunktion ? {} : { lernfunktion_zeigen: false }) });
      }}>
        <option value="">Nicht zugeordnet</option>
        {LERN_FUNKTIONSKATALOG.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
      </select>
    </label>
    <label className="flex items-center gap-1.5 text-muted-foreground">
      <input type="checkbox" disabled={!funktion} checked={!!funktion && folie.lernfunktion_zeigen === true} onChange={(e) => onAendern({ lernfunktion_zeigen: e.target.checked })} /> Auf Folie anzeigen
    </label>
  </div>;
}