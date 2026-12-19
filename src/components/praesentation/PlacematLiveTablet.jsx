import React from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

export default function PlacematLiveTablet({ live, nr }) {
  const { stand, fehler, wartet, senden } = live;
  const [text, setText] = React.useState(null);
  const phase = stand?.phase;
  const passt = phase != null && Number(stand.key) + phase === nr;
  if (!passt) return <p role="status" className="text-lg">{fehler || 'Placemat wird verbunden …'}</p>;
  const einzel = phase === 0;
  const gespeichert = (einzel ? stand.idee : stand.vorschlag) || '';
  const wert = text ?? gespeichert;
  const darfSchreiben = einzel || stand.schreiben;
  return <div className="space-y-3 text-left text-lg">
    {stand.team >= 0 && <p className="font-semibold">Team {stand.team + 1}{stand.schreiben ? ' · Du hältst den Vorschlag fest' : ''}</p>}
    {phase === 1 && (stand.team < 0 ? <p>Du bist noch keinem Team zugeteilt.</p> : <div>
      <p className="font-semibold">Ideen aus eurem Team</p>
      {stand.ideen.length ? <ul className="list-disc space-y-1 pl-6">{stand.ideen.map((idee, i) => <li key={i} className="whitespace-pre-line break-words">{idee}</li>)}</ul> : <p>In eurem Team wurden noch keine Ideen gespeichert.</p>}
      {!stand.schreiben && <p className="mt-2 whitespace-pre-line break-words">{stand.vorschlag ? `Euer Vorschlag: ${stand.vorschlag}` : 'Eine Person aus eurem Team hält den Vorschlag fest.'}</p>}
    </div>)}
    {darfSchreiben && <form className="space-y-2" onSubmit={(e) => { e.preventDefault(); senden(einzel ? 'idee' : 'vorschlag', { text: wert }); }}>
      <label className="block font-semibold">{einzel ? 'Meine Ideen (jetzt nur für mich)' : 'Unser Teamvorschlag'}
        <Textarea value={wert} maxLength={einzel ? 400 : 160} disabled={wartet} onChange={(e) => setText(e.target.value)} className="mt-1 text-lg" />
      </label>
      <Button type="submit" disabled={wartet || !wert.trim() || wert.trim() === gespeichert}>{wartet ? 'Wird gespeichert …' : einzel ? 'Ideen speichern' : 'Vorschlag speichern'}</Button>
      {!wartet && !!gespeichert && wert.trim() === gespeichert && <span role="status" className="ml-3 text-muted-foreground">Gespeichert</span>}
    </form>}
    {phase === 2 && <p className="whitespace-pre-line break-words">{stand.frei || 'Warte auf einen freigegebenen Teamvorschlag.'}</p>}
    {fehler && <p role="alert" className="text-destructive">{fehler}</p>}
  </div>;
}