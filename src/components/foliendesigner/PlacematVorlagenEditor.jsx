import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import PlacematDigitalVorschau from '@/components/aktivitaetengalerie/PlacematDigitalVorschau';
import PlacematUebernehmenDialog from '@/components/foliendesigner/PlacematUebernehmenDialog';
import { PLACEMAT_DIGITAL } from '@/lib/placematDigital';
import LernFunktionsFeld from '@/components/foliendesigner/LernFunktionsFeld';

const KEY = 'pool-manager:placemat-vorlagenentwurf';
const FELDER = [['titel', 'Überschrift', 55], ['methodisch', 'Arbeitsweise', 155], ['inhalt', 'Fachauftrag', 180]];
const lesen = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
};

export default function PlacematVorlagenEditor() {
  const [schritt, setSchritt] = React.useState(0);
  const [entwurf, setEntwurf] = React.useState(lesen);
  const [meldung, setMeldung] = React.useState('');
  const basis = PLACEMAT_DIGITAL.folien[schritt];
  const folie = { ...basis, ...entwurf[schritt] };
  const aendern = (patch) => { setEntwurf((e) => ({ ...e, [schritt]: { ...e[schritt], ...patch } })); setMeldung(''); };
  const setzen = (feld, wert) => aendern({ [feld]: wert });
  const speichern = (wert) => {
    try { localStorage.setItem(KEY, JSON.stringify(wert)); setMeldung('Entwurf auf diesem Gerät gespeichert.'); }
    catch { setMeldung('Der Entwurf konnte auf diesem Gerät nicht gespeichert werden.'); }
  };
  return <section className="w-full max-w-5xl space-y-4">
    <div><h2 className="font-display text-lg font-semibold">Vorlage: Placemat digital</h2><p className="text-sm text-muted-foreground">Ändere die Inhalte. Raster, Symbole und die Reihenfolge bleiben gleich. Der Entwurf gilt nur auf diesem Gerät und ändert weder das Galeriemuster noch laufende Stunden.</p></div>
    <div className="flex flex-wrap gap-2" aria-label="Schritt wählen">
      {['Einzelarbeit', 'Teamarbeit', 'Plenum'].map((name, i) => <Button key={name} size="sm" variant={schritt === i ? 'default' : 'outline'} aria-pressed={schritt === i} onClick={() => setSchritt(i)}>{i + 1}. {name}</Button>)}
    </div>
    <form className="space-y-3 rounded-xl border bg-card p-4" onSubmit={(e) => { e.preventDefault(); speichern(entwurf); }}>
      <LernFunktionsFeld folie={folie} onAendern={aendern} />
      <p className="text-sm text-muted-foreground">Mit Enter setzt du in „Arbeitsweise“ und „Fachauftrag“ einen Zeilenumbruch.</p>
      {FELDER.map(([feld, label, max]) => {
        const Control = feld === 'titel' ? Input : Textarea;
        return <label key={feld} className="block space-y-1 text-sm font-medium"><span>{label}</span><Control maxLength={max} value={folie[feld]} onChange={(e) => setzen(feld, e.target.value)} /></label>;
      })}
      <div className="flex flex-wrap items-center gap-2"><Button size="sm" type="submit">Entwurf speichern</Button><Button size="sm" type="button" variant="outline" onClick={() => { setEntwurf({}); speichern({}); }}>Muster wiederherstellen</Button><span role="status" className="text-sm text-muted-foreground">{meldung}</span></div>
    </form>
    <PlacematUebernehmenDialog folien={PLACEMAT_DIGITAL.folien.map((vorlage, i) => ({ ...vorlage, ...entwurf[i] }))} />
    <PlacematDigitalVorschau folie={folie} schritt={schritt} />
  </section>;
}