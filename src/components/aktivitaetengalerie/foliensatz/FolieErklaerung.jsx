import React from 'react';
import { CI_FOLIENTYPEN } from '@/lib/folienCI';
import { STANDARD_FOLIEN } from '@/lib/standardFolienBibliothek';
import { CI_REGELN } from '@/lib/standardFolienRegeln';
import { FREIGABE_TEXT } from '@/lib/folienSymbole';
import FolienRegie from './FolienRegie';

const alsListe = (x) => (Array.isArray(x) ? x : x ? [x] : []);
const istOptional = (f) => /^(soll|sollen|gibt es|wird|werden|ist .* zuschaltbar)/i.test(f.trim());

export default function FolieErklaerung({ folie }) {
  const standard = STANDARD_FOLIEN.find((s) => s.key === folie.standard);
  const art = folie.folienart || standard?.name || CI_FOLIENTYPEN[folie.folientyp]?.name || 'Folie';
  const zweck = folie.zweck || folie.erklaerung || folie.beschreibung || standard?.lehrer;
  const elemente = alsListe(folie.liegt);
  const fragen = [...new Set(CI_REGELN[folie.standard]?.klaeren || alsListe(folie.entscheidungen || folie.abfrage))];
  return <div className="space-y-3 pb-1">
    <section aria-label="Folienart und Zweck" className="text-sm">
      <h3 className="font-semibold">{art}</h3>
      {zweck && <p className="mt-1 text-muted-foreground">{zweck}</p>}
    </section>
    <section aria-label="Regie für die Lehrkraft" className="space-y-2 text-sm">
      <h3 className="font-semibold">Regie für die Lehrkraft</h3>
      <FolienRegie regie={folie.regie} />
      <p className="text-muted-foreground"><b>Weiter:</b> {FREIGABE_TEXT[folie.freigabe] || 'Lehrkraft gibt frei'}{folie.freigabe === 'zeit' && folie.minuten ? ` (${folie.minuten} Min.)` : ''}</p>
      {fragen.length > 0 && <div className="text-muted-foreground">
        <p className="font-medium">Vorbereitung</p>
        <ul className="list-disc space-y-1 pl-5">{fragen.map((frage) => <li key={frage}>{istOptional(frage) ? 'Optional: ' : ''}{frage}</li>)}</ul>
      </div>}
    </section>
    {elemente.length > 0 && <details key={folie.id} className="rounded-lg border px-3 py-2 text-sm text-muted-foreground">
      <summary className="cursor-pointer font-medium">Folienaufbau</summary>
      <ul className="mt-2 list-disc space-y-1 pl-5">{elemente.map((element) => <li key={element}>{element}</li>)}</ul>
    </details>}
  </div>;
}