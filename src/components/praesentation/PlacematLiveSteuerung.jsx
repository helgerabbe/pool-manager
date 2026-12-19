import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

/** Separate Lehrkraftansicht: nicht auf der öffentlichen Tafel einblenden. */
export default function PlacematLiveSteuerung({ raum, live }) {
  const { stand, fehler, wartet, senden } = live;
  const nr = raum.aktueller_schritt;
  const aktiv = stand?.phase != null && Number(stand.key) + stand.phase === nr;
  const gruppen = stand?.gruppen || [];
  return <div className="h-full overflow-auto bg-background p-6"><section className="mx-auto max-w-2xl space-y-4">
    <h1 className="font-display text-xl font-bold">Placemat-Steuerung</h1>
    <p className="text-sm text-muted-foreground">Öffne diese Ansicht auf deinem Gerät, nicht auf der Tafel. Den Phasenwechsel steuerst du in der <Link to={`/praesentation/${raum.id}`} className="underline">Präsentationsansicht</Link>.</p>
    {!raum.aktiv ? <p>Die Stunde ist beendet.</p> : !stand ? <p role="status">Warte auf die Verbindung zum Placemat-Raum …</p> : <>
      <p>{stand.anzahl} Lernende beigetreten</p>
      {!aktiv && <p>Die Steuerung ist verfügbar, sobald die erste Placemat-Folie angezeigt wird.</p>}
      {aktiv && stand.phase === 0 && <Button disabled={wartet || stand.anzahl < 2 || gruppen.length > 0} onClick={() => senden('gruppen')}>Teams bilden</Button>}
      {aktiv && stand.phase === 0 && !gruppen.length && <p className="text-sm text-muted-foreground">Bilde die Teams vor dem Wechsel zur Teamarbeit. Danach sehen die Lernenden die gespeicherten Ideen ihres Teams.</p>}
      {aktiv && stand.phase === 2 && !gruppen.some((g) => g.vorschlag) && <p>Es wurden keine Teamvorschläge gespeichert.</p>}
      {aktiv && gruppen.length > 0 && <ul className="space-y-2">
        {gruppen.map((g) => <li key={g.nr} className="space-y-2 rounded-lg border bg-card p-3">
          <p className="font-medium">Team {g.nr + 1} · {g.anzahl} Personen</p>
          {stand.phase === 2 && (g.vorschlag ? <>
            <p className="whitespace-pre-line break-words">{g.vorschlag}</p>
            <Button size="sm" variant={stand.freiesTeam === g.nr ? 'outline' : 'default'} disabled={wartet} onClick={() => senden('freigabe', { team: stand.freiesTeam === g.nr ? null : g.nr })}>{stand.freiesTeam === g.nr ? 'Von der Tafel nehmen' : 'An der Tafel zeigen'}</Button>
          </> : <p className="text-sm text-muted-foreground">Kein Vorschlag gespeichert.</p>)}
        </li>)}
      </ul>}
    </>}
    {fehler && <p role="alert" className="text-destructive">{fehler}</p>}
  </section></div>;
}