import React from 'react';
import { Button } from '@/components/ui/button';
import FolieAnzeige from '@/components/aktivitaetengalerie/foliensatz/FolieAnzeige';
import { FOLIEN_MUSTER } from '@/lib/folienMuster';
import { PLACEMAT_DIGITAL } from '@/lib/placematDigital';
import PlacematDigitalVorschau from '@/components/aktivitaetengalerie/PlacematDigitalVorschau';

const REGIE = [['tun', 'Was tue ich jetzt?'], ['weiter', 'Woran erkenne ich, dass es weitergehen kann?'], ['vereinfachen', 'Was vereinfache ich, wenn es stockt?']];

export default function FolienMuster() {
  const [auswahl, setAuswahl] = React.useState(0);
  const [schritt, setSchritt] = React.useState(0);
  const [digital, setDigital] = React.useState(false);
  const basis = FOLIEN_MUSTER[auswahl];
  const istPlacemat = basis.id === 'placemat';
  const muster = istPlacemat && digital ? PLACEMAT_DIGITAL : basis;
  const folie = muster.folien[schritt];
  return (
    <section className="space-y-4 border-t pt-6">
      <div>
        <h3 className="font-display text-xl font-bold">Vier Musterfoliensätze</h3>
        <p className="text-sm text-muted-foreground">Die Regiehinweise sind nur für die Lehrkraft.</p>
      </div>
      <div className="flex flex-wrap gap-2" aria-label="Methode wählen">
        {FOLIEN_MUSTER.map((m, i) => <Button key={m.id} size="sm" variant={i === auswahl ? 'default' : 'outline'} aria-pressed={i === auswahl} onClick={() => { setAuswahl(i); setSchritt(0); }}>{m.name}</Button>)}
      </div>
      {istPlacemat && <div className="flex flex-wrap gap-2" aria-label="Placemat-Variante">
        {[false, true].map((wert) => <Button key={String(wert)} size="sm" variant={digital === wert ? 'secondary' : 'ghost'} aria-pressed={digital === wert} onClick={() => { if (digital !== wert) { setDigital(wert); setSchritt(0); } }}>{wert ? 'Digital' : 'Analog'}</Button>)}
      </div>}
      <div className="space-y-3 rounded-xl border bg-card p-4">
        <p className="font-semibold">{muster.thema}</p>
        <p className="text-sm"><strong>Vorbereitung:</strong> {muster.vorbereiten}</p>
        <ol className="flex flex-wrap gap-2" aria-label="Folienfolge">
          {muster.folien.map((f, i) => <li key={f.titel}><Button size="sm" variant={i === schritt ? 'secondary' : 'ghost'} aria-current={i === schritt ? 'step' : undefined} onClick={() => setSchritt(i)}>{i + 1}. {f.titel}</Button></li>)}
        </ol>
        {muster === PLACEMAT_DIGITAL ? <PlacematDigitalVorschau folie={folie} schritt={schritt} /> : <FolieAnzeige key={`${muster.id}-${schritt}`} folie={folie} ansicht="lehrer" kopf={{ thema: muster.name }} />}
        <dl className="grid gap-3 rounded-lg bg-muted/50 p-4 text-sm md:grid-cols-3">
          {REGIE.map(([key, label]) => <div key={key}><dt className="font-semibold">{label}</dt><dd className="mt-1 text-muted-foreground">{folie.regie[key]}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}