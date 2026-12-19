import React from 'react';
import { CI_GRUND } from '@/lib/folienCI';
import { LERN_FUNKTIONSKATALOG } from '@/lib/lernFunktionen';
import LernFunktionsZeichen from '@/components/foliendesigner/LernFunktionsZeichen';
import StimmenBlase from './vorlagen/StimmenBlase';
import KontextKennung from './vorlagen/KontextKennung';
import AbstimmungsVergleich from './vorlagen/AbstimmungsVergleich';
import KriterienRueckmeldung from './vorlagen/KriterienRueckmeldung';

export default function CiMethodenElementeVorschau() {
  return <div className="w-full max-w-4xl space-y-5 rounded-xl p-4 text-left ring-1 ring-border" style={{ background: CI_GRUND.hintergrund, color: CI_GRUND.text }}>
    <section className="space-y-2"><h3 className="text-sm font-semibold">Kopfleiste · Lernfunktionszeichen</h3>
      <div className="flex flex-wrap gap-2">{LERN_FUNKTIONSKATALOG.map(([id]) => <LernFunktionsZeichen key={id} funktion={id} />)}</div>
    </section>
    <section className="space-y-2 border-t pt-4"><h3 className="text-sm font-semibold">Figurenstimmen</h3>
      <div className="grid gap-3 sm:grid-cols-3">
        <StimmenBlase figur="Mia" aussage="Ich glaube, das Wasser kommt aus dem Glas." />
        <StimmenBlase figur="Ben" aussage="Ich glaube, das Wasser kommt aus der Luft." />
        <StimmenBlase figur="Lea" aussage="Ich glaube, das Wasser kommt aus der Glaswand." />
      </div>
    </section>
    <section className="space-y-2 border-t pt-4"><h3 className="text-sm font-semibold">Gruppen-, Stations- und Rundenkennungen</h3>
      <div className="flex flex-wrap gap-2"><KontextKennung art="gruppe" label="Stammgruppe 2" /><KontextKennung art="gruppe" gruppe="B" label="Expertengruppe B" /><KontextKennung art="station" label="Stand A" /><KontextKennung art="runde" label="Runde 2 von 2" /></div>
    </section>
    <section className="space-y-2 border-t pt-4"><h3 className="text-sm font-semibold">Abstimmungsvergleich</h3>
      <AbstimmungsVergleich optionen={['Antwort A', 'Antwort B']} runden={[{ titel: 'Runde 1', stimmen: 20, anteile: [40, 60] }, { titel: 'Runde 2', stimmen: 20, anteile: [75, 25] }]} />
    </section>
    <section className="space-y-2 border-t pt-4"><h3 className="text-sm font-semibold">Kriterien mit Rückmeldefeldern</h3>
      <KriterienRueckmeldung kriterien={['Verständlichkeit', 'Begründung']} felder={[{ id: 'staerke', label: 'Das gelingt gut', wert: 'Das Beispiel macht die Idee verständlich.' }, { id: 'weiter', label: 'Nächster Schritt', wert: 'Ergänzt eine Begründung.' }]} />
    </section>
  </div>;
}