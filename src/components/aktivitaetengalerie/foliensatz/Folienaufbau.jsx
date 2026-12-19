import React from 'react';
import { folienaufbau } from '@/lib/folienaufbau';

export default function Folienaufbau({ folie, ansicht, vorschau }) {
  const zeilen = folienaufbau(folie, ansicht, vorschau);
  return <details className="rounded-lg border px-3 py-2 text-sm">
    <summary className="cursor-pointer font-medium">Folienaufbau</summary>
    <p className="mt-2 text-muted-foreground">{ansicht === 'schueler' ? 'Tablet' : 'Tafel'} · Bausteine aus „4. Layoutvorlagen“ und ihre relative Anordnung.</p>
    <table className="mt-2 w-full table-fixed text-left">
      <thead><tr className="border-b text-muted-foreground">
        <th scope="col" className="w-[29%] py-2 pr-3 font-medium">Bereich und Position</th>
        <th scope="col" className="w-[32%] py-2 pr-3 font-medium">Baustein im Layout-Konzept</th>
        <th scope="col" className="py-2 font-medium">Inhalt oder Funktion</th>
      </tr></thead>
      <tbody>{zeilen.map(([ort, baustein, funktion], i) => <tr key={`${ort}-${baustein}-${i}`} className="border-b align-top last:border-b-0">
        <td className="break-words py-2 pr-3 text-muted-foreground">{ort}</td>
        <td className="break-words py-2 pr-3 font-medium">{baustein}</td>
        <td className="whitespace-pre-line break-words py-2 text-muted-foreground">{funktion}</td>
      </tr>)}</tbody>
    </table>
  </details>;
}