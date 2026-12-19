import React from 'react';
import { Textarea } from '@/components/ui/textarea';

const BEISPIELE = ['Trinkflaschen wieder auffüllen.', 'Mehrwegbecher am Kiosk anbieten.', 'Eine Kiste für ausleihbare Brotdosen aufstellen.'];

export default function PlacematTablet({ schritt, idee, setIdee, mitte, setMitte }) {
  return (
    <section className="space-y-3 rounded-xl border bg-muted/30 p-4" aria-label="Tablet-Vorschau">
      <div><p className="font-semibold">Tablet · Team 1</p><p className="text-sm text-muted-foreground">Du bist in dieser Vorschau die Schreibperson; die anderen Außenfelder enthalten Beispieldaten.</p></div>
      {schritt === 0 ? (
        <label className="block space-y-2 text-sm font-medium">
          <span>Dein Außenfeld · nur für dich sichtbar</span>
          <Textarea value={idee} onChange={(e) => setIdee(e.target.value)} placeholder="Notiere hier deine Ideen …" />
        </label>
      ) : schritt === 1 ? (
        <div className="grid gap-2 sm:grid-cols-2">
          <p className="whitespace-pre-wrap break-words rounded-lg border bg-card p-3 text-sm"><strong>Dein Außenfeld:</strong> {idee.trim() || 'Noch keine Idee notiert.'}</p>
          {BEISPIELE.map((text, i) => <p key={text} className="rounded-lg border bg-card p-3 text-sm"><strong>Außenfeld {i + 2}:</strong> {text}</p>)}
          <label className="space-y-2 rounded-lg border border-primary/30 bg-card p-3 text-sm font-medium sm:col-span-2">
            <span>Gemeinsames Mittelfeld · nur die Schreibperson bearbeitet es</span>
            <Textarea maxLength={160} value={mitte} onChange={(e) => setMitte(e.target.value)} placeholder="Wir schlagen … vor, weil …" />
          </label>
        </div>
      ) : (
        <p className="whitespace-pre-wrap break-words text-sm"><strong>Euer Mittelfeld:</strong> {mitte.trim() || 'Noch kein Teamvorschlag. Du kannst ihn in Schritt 2 eintragen.'}</p>
      )}
    </section>
  );
}