import React from 'react';
import { Lock, RotateCcw, Pencil, Type, Image as Bild } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import DateiFeld from '@/components/foliendesigner/einstellungen/DateiFeld';
import { folienName } from '@/lib/stundenbaukasten';

const Kopf = ({ icon: I, children }) => <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground"><I className="h-3.5 w-3.5" />{children}</p>;

/**
 * Rechte Leiste des Folienfensters für Vorlagenfolien (Etappe 7): alle Griffe der Folie auf einen Blick.
 * Texte hier oder direkt auf der Folie ändern, Bilder hinzufügen, Funktionsfelder vergrößern, Lage zurücksetzen.
 */
export default function GriffLeiste({ f, ansicht, griffe, gewaehlt, onWahl, feldSetzen, lageSetzen, merke, onKarte }) {
  const lage = (name) => f.lage?.[ansicht]?.[name];
  const zuruecksetzen = (name) => lageSetzen(name, null, true);
  // Als Funktionen aufgerufen (nicht als Komponenten), damit Eingabefelder beim Tippen den Fokus behalten.
  const rahmen = (name, inhalt) => (
    <div key={name} onClick={() => onWahl(name)} className={`space-y-1.5 rounded-lg p-2 ${gewaehlt === name ? 'bg-primary/5 ring-2 ring-primary' : ''}`}>{inhalt}</div>
  );
  const zurueck = (name) => (lage(name) ? <button onClick={() => zuruecksetzen(name)} className="flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground"><RotateCcw className="h-3 w-3" /> Lage zurücksetzen</button> : null);
  const texte = griffe.filter((g) => g.art === 'text');
  const bilder = griffe.filter((g) => g.art === 'bild');
  const funktionen = griffe.filter((g) => g.art === 'funktion');

  return (
    <aside className="w-80 shrink-0 space-y-4 overflow-y-auto border-l bg-card p-4 text-sm">
      <div>
        <p className="font-semibold">Vorlage „{folienName(f)}“</p>
        <p className="mt-1 text-xs text-muted-foreground">Gestrichelte Texte anklicken und direkt schreiben, am blauen Griff verschieben. Teile mit Schloss sind Funktionen: verschieben und vergrößern, aber nicht ändern.</p>
      </div>
      {texte.length > 0 && (
        <div className="space-y-1">
          <Kopf icon={Type}>Texte</Kopf>
          {texte.map((g) => (
            rahmen(g.name, <>
              <p className="text-xs font-medium">{g.label}</p>
              {g.liste ? (
                <Textarea rows={4} value={(f[g.name] ?? g.vorgabe ?? []).join('\n')} placeholder={g.platzhalter || 'Eine Zeile pro Eintrag'} onFocus={() => { onWahl(g.name); merke(); }}
                  onChange={(e) => feldSetzen(g.name, e.target.value.split('\n'), true)} className="text-sm" />
              ) : (
                <Textarea rows={2} value={f[g.name] ?? g.vorgabe ?? ''} placeholder={g.platzhalter} onFocus={() => { onWahl(g.name); merke(); }}
                  onChange={(e) => feldSetzen(g.name, e.target.value, true)} className="text-sm" />
              )}
              {g.liste && <p className="text-[11px] text-muted-foreground">Eine Zeile pro Eintrag.</p>}
              {zurueck(g.name)}
            </>)
          ))}
        </div>
      )}
      {bilder.length > 0 && (
        <div className="space-y-1">
          <Kopf icon={Bild}>Bild</Kopf>
          {bilder.map((g) => (
            rahmen(g.name, <>
              <p className="text-xs font-medium">{g.label}</p>
              <Input value={f[g.name] || ''} placeholder="Bildadresse https://…" onFocus={() => merke()} onChange={(e) => feldSetzen(g.name, e.target.value, true)} className="h-8 text-xs" />
              <DateiFeld accept="image/*" label="Bild hochladen" setze={(uri) => feldSetzen(g.name, uri)} />
              {f[g.name] && <button onClick={() => feldSetzen(g.name, null)} className="text-[11px] text-destructive hover:underline">Bild entfernen</button>}
              {zurueck(g.name)}
            </>)
          ))}
        </div>
      )}
      {funktionen.length > 0 && (
        <div className="space-y-1">
          <Kopf icon={Lock}>Funktionsfelder</Kopf>
          {funktionen.map((g) => (
            rahmen(g.name, <>
              <p className="text-xs font-medium">{g.label}</p>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-muted-foreground">Größe</span>
                <Slider min={0.5} max={2} step={0.1} value={[lage(g.name)?.s || 1]} onPointerDown={() => merke()}
                  onValueChange={([v]) => lageSetzen(g.name, { ...lage(g.name), s: v })} className="flex-1" />
                <span className="w-9 text-right text-[11px] tabular-nums text-muted-foreground">{Math.round((lage(g.name)?.s || 1) * 100)} %</span>
              </div>
              {zurueck(g.name)}
            </>)
          ))}
        </div>
      )}
      <div className="space-y-1.5 border-t pt-3">
        <p className="text-xs text-muted-foreground">Zeit, Sozialform und weitere Angaben stehen in der Karte.</p>
        <Button size="sm" variant="outline" className="gap-1.5" onClick={onKarte}><Pencil className="h-4 w-4" /> In der Karte bearbeiten</Button>
      </div>
    </aside>
  );
}
