import React from 'react';
import { FREIGABE_TEXT } from '@/lib/folienSymbole';
import FolienRegie from './FolienRegie';

export default function BrainDumpFolienInfo({ folie }) {
  const inhalte = Array.isArray(folie.liegt) ? folie.liegt : folie.liegt ? [folie.liegt] : [];
  return <div className="space-y-3 pb-1">
    {folie.regie ? <section aria-label="Regie für die Lehrkraft" className="space-y-2">
      <h3 className="text-sm font-semibold">Regie für die Lehrkraft</h3>
      <FolienRegie regie={folie.regie} />
    </section> : folie.erklaerung && <p className="text-sm text-muted-foreground">{folie.erklaerung}</p>}
    <details key={folie.id} className="rounded-lg border px-3 py-2 text-sm text-muted-foreground">
      <summary className="cursor-pointer font-medium">Folienaufbau und Steuerung</summary>
      <div className="mt-2 space-y-2">
        {inhalte.length > 0 && <ul className="list-disc space-y-1 pl-5">{inhalte.map((inhalt) => <li key={inhalt}>{inhalt}</li>)}</ul>}
        <p><b>Weiter:</b> {FREIGABE_TEXT[folie.freigabe] || 'Lehrkraft gibt frei'}{folie.freigabe === 'zeit' && folie.minuten ? ` (${folie.minuten} Min.)` : ''}</p>
      </div>
    </details>
  </div>;
}