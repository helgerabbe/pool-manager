import React from 'react';
import { Button } from '@/components/ui/button';
import FolieAnzeige from '@/components/aktivitaetengalerie/foliensatz/FolieAnzeige';
import { FOLIEN_MUSTER } from '@/lib/folienMuster';

const BLITZLICHT = FOLIEN_MUSTER.find((muster) => muster.id === 'blitzlicht');

export default function BlitzlichtRasterProbe() {
  const [schritt, setSchritt] = React.useState(0);
  return <section className="w-full max-w-5xl space-y-3">
    <div><h2 className="font-display text-lg font-semibold">Gegenprobe: Blitzlicht</h2><p className="text-sm text-muted-foreground">Analoge Durchführung: nur Tafel und Gespräch, keine Tablet-Eingabe oder Gruppensteuerung.</p></div>
    <div className="flex flex-wrap gap-2" aria-label="Blitzlicht-Folie wählen">
      {BLITZLICHT.folien.map((folie, i) => <Button key={folie.titel} size="sm" variant={schritt === i ? 'default' : 'outline'} aria-pressed={schritt === i} onClick={() => setSchritt(i)}>{i + 1}. {folie.titel}</Button>)}
    </div>
    <FolieAnzeige key={schritt} folie={BLITZLICHT.folien[schritt]} kopf={{ einheit: 'Unterricht', thema: '' }} vorschau />
  </section>;
}