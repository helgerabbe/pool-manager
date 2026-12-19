import React from 'react';
import { Button } from '@/components/ui/button';
import FolieAnzeige from '@/components/aktivitaetengalerie/foliensatz/FolieAnzeige';
import PlacematTablet from '@/components/aktivitaetengalerie/PlacematTablet';

export default function PlacematDigitalVorschau({ folie, schritt }) {
  const [ansicht, setAnsicht] = React.useState('tafel');
  const [idee, setIdee] = React.useState('');
  const [mitte, setMitte] = React.useState('');
  const [sichtbar, setSichtbar] = React.useState(false);
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">Interaktive Vorschau auf diesem Gerät. Keine Verbindung zu einer Klasse und keine dauerhafte Speicherung.</p>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant={ansicht === 'tafel' ? 'default' : 'outline'} aria-pressed={ansicht === 'tafel'} onClick={() => setAnsicht('tafel')}>Tafel</Button>
        <Button size="sm" variant={ansicht === 'tablet' ? 'default' : 'outline'} aria-pressed={ansicht === 'tablet'} onClick={() => setAnsicht('tablet')}>Tablet</Button>
      </div>
      <FolieAnzeige
        key={`${ansicht}-${schritt}`}
        folie={ansicht === 'tafel' && schritt === 2 && sichtbar ? { ...folie, vorlage: 'sicherung', folientyp: 'sicherung', punkte: [mitte.trim()] } : folie}
        ansicht={ansicht === 'tafel' ? 'lehrer' : 'schueler'} kopf={{ einheit: 'Unterricht', thema: '' }} vorschau
        arbeitsflaeche={ansicht === 'tablet' ? <PlacematTablet schritt={schritt} idee={idee} setIdee={setIdee} mitte={mitte} setMitte={(text) => { setMitte(text); setSichtbar(false); }} /> : undefined}
      />
      {ansicht === 'tafel' && schritt === 2 && <Button size="sm" variant="outline" disabled={!mitte.trim()} aria-pressed={sichtbar} onClick={() => setSichtbar((s) => !s)}>{sichtbar ? 'Teamvorschlag ausblenden' : 'Teamvorschlag für die Tafel freigeben'}</Button>}
    </div>
  );
}