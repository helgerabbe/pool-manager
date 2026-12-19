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
      {ansicht === 'tafel' ? <>
        <FolieAnzeige key={schritt} folie={folie} ansicht="lehrer" kopf={{ einheit: 'Placemat', thema: 'Weniger Müll in der Schule' }} />
        {schritt === 2 && <div className="space-y-2">
          <Button size="sm" variant="outline" disabled={!mitte.trim()} aria-pressed={sichtbar} onClick={() => setSichtbar((s) => !s)}>{sichtbar ? 'Teamvorschlag ausblenden' : 'Teamvorschlag für die Tafel freigeben'}</Button>
          {sichtbar && mitte.trim() && <p className="whitespace-pre-wrap break-words rounded-lg border bg-card p-4 text-sm" aria-live="polite"><strong>Vorschlag aus dem Mittelfeld:</strong> {mitte.trim()}</p>}
        </div>}
      </> : <div className="space-y-3">
        <div className="rounded-xl border bg-card p-4 text-sm">
          <p className="font-semibold">{folie.inhalt}</p>
          <p className="mt-1 text-muted-foreground">{folie.methodisch}</p>
        </div>
        <PlacematTablet schritt={schritt} idee={idee} setIdee={setIdee} mitte={mitte} setMitte={(text) => { setMitte(text); setSichtbar(false); }} />
      </div>}
    </div>
  );
}