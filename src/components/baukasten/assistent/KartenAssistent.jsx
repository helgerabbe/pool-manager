import React from 'react';
import { Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import useKartenAssistent from '@/hooks/useKartenAssistent';
import { istOffen } from '@/lib/stundenbaukasten';
import { kategorieText } from '../KategorieWahl';
import SchwebenderAssistent, { Nachricht } from './SchwebenderAssistent';

function FragenListe({ einleitung, fragen, knopf, denkt, onAlle }) {
  return (
    <div className="space-y-2 rounded-xl border bg-card p-3 text-sm">
      {einleitung && <p>{einleitung}</p>}
      {fragen?.length > 0 && (
        <ol className="list-decimal space-y-1.5 pl-5">
          {fragen.map((q, j) => <li key={j}><span className="font-medium">{q.frage}</span><br /><span className="text-muted-foreground">Vorschlag: {q.vorschlag}</span></li>)}
        </ol>
      )}
      <Button size="sm" variant="outline" disabled={denkt} onClick={onAlle}><Wand2 className="h-4 w-4" /> {knopf}</Button>
    </div>
  );
}

/** Assistent mit Fokus auf einer Karte oder einer ihrer Folien (Etappe 6). */
export default function KartenAssistent({ schale, b, finde, ...rest }) {
  const k = useKartenAssistent({ b, finde, ...rest });
  const leer = !k.werkstatt && !k.methodenVorlage && !k.gespraech.length;
  return (
    <SchwebenderAssistent {...schale} denkt={k.denkt} platzhalter={k.platzhalter} onSenden={k.senden}>
      {leer && (
        <p className="text-sm text-muted-foreground">
          {k.modus === 'aendern'
            ? `Sag mir, was an Folie ${k.folienNr + 1} anders werden soll, oder frag mich etwas zu dieser Karte.`
            : `Du baust: ${k.typ === 'methode' ? `Methode ${b.methode}` : kategorieText(b, finde)}. Beschreib, was auf eine neue Folie soll.`}
        </p>
      )}
      {k.werkstatt && (!k.wsFragen
        ? <p className="text-sm text-muted-foreground">Ich schaue, was ich für diese Karte noch wissen muss …</p>
        : <FragenListe einleitung={k.wsFragen.einleitung} fragen={k.wsFragen.fragen} knopf="Vorschläge übernehmen und ausarbeiten" denkt={k.denkt} onAlle={() => k.senden('Alle Vorschläge passen so.')} />)}
      {!k.werkstatt && !k.methodenVorlage && k.typ !== 'methode' && istOffen(b) && !b.ausgearbeitet && (
        <Button size="sm" variant="outline" disabled={k.denkt} onClick={() => k.setWerkstatt(true)}><Wand2 className="h-4 w-4" /> Karte ausarbeiten</Button>
      )}
      {k.methodenVorlage && k.fragen?.fragen?.length > 0 && (
        <FragenListe einleitung={k.fragen.einleitung} fragen={k.fragen.fragen} knopf="Vorschläge übernehmen und Folien füllen" denkt={k.denkt} onAlle={() => k.senden('Alle Vorschläge passen so.')} />
      )}
      {k.gespraech.slice(-10).map((m, j) => <Nachricht key={j} m={m} />)}
    </SchwebenderAssistent>
  );
}
