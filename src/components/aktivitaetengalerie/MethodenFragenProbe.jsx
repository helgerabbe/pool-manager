import React from 'react';
import { MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { vorschauFragen } from './methodenVorschauDaten';

export default function MethodenFragenProbe({ text }) {
  const fragen = React.useMemo(() => vorschauFragen(text), [text]);
  const [index, setIndex] = React.useState(0);
  const [antworten, setAntworten] = React.useState({});
  const feldId = React.useId();
  const frage = fragen[index];
  const antwort = antworten[index];
  const wahl = frage?.optionen[antwort];
  const antwortenSetzen = (wert) => setAntworten((alt) => ({ ...alt, [index]: wert }));
  return (
    <section className="space-y-2 border-t pt-4">
      <h3 className="flex items-center gap-2 text-sm font-semibold"><MessageSquare className="size-4 text-primary" /> Was fragt mich der Assistent?</h3>
      <p className="text-xs text-muted-foreground">Probelauf mit dem Entscheidungsbaum dieser Methode. Deine Antworten werden nicht gespeichert.</p>
      {!fragen.length ? <p className="rounded-lg bg-muted p-3 text-sm">Für diese Methode sind noch keine Assistentenfragen hinterlegt.</p> : <>
        <div className="space-y-2 rounded-xl border bg-card p-4">
          <p aria-live="polite" className="text-xs font-semibold text-muted-foreground">{frage ? `Schritt ${index + 1} von ${fragen.length}${frage.fest ? ' · Keine Auswahl nötig' : ''}` : 'Vorschau abgeschlossen'}</p>
          {frage && <>
            <p id={feldId} className="text-sm font-semibold">{frage.titel}</p>
            {frage.hinweis && <p className="text-sm text-muted-foreground">{frage.hinweis}</p>}
            {frage.fest ? <p className="text-sm">{frage.fest}</p> : frage.optionen.length ? <>
              <div role="group" aria-labelledby={feldId} className="flex flex-wrap gap-2">
                {frage.optionen.map((option, i) => <Button key={i} size="sm" className="h-auto whitespace-normal text-left" variant={antwort === i ? 'default' : 'outline'} aria-pressed={antwort === i} onClick={() => antwortenSetzen(i)}>{option.label}</Button>)}
              </div>
              {wahl?.folge && <p aria-live="polite" className="rounded-lg bg-muted p-2.5 text-sm"><strong>Das folgt daraus:</strong> {wahl.folge}</p>}
            </> : <Input aria-labelledby={feldId} placeholder="Antwort ausprobieren …" value={antwort ?? ''} onChange={(e) => antwortenSetzen(e.target.value)} />}
          </>}
        </div>
        <div className="flex justify-between gap-2">
          <Button size="sm" variant="outline" disabled={index === 0} onClick={() => setIndex(index - 1)}>Zurück</Button>
          {frage ? <Button size="sm" onClick={() => setIndex(index + 1)}>{index + 1 === fragen.length ? 'Abschließen' : 'Weiter'}</Button> :
            <Button size="sm" onClick={() => { setIndex(0); setAntworten({}); }}>Nochmal ausprobieren</Button>}
        </div>
      </>}
    </section>
  );
}