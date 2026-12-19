import React from 'react';
import { Copy, BringToFront, SendToBack, Trash2, Bold, AlignLeft, AlignCenter, List } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import FarbWahl from '@/components/foliendesigner/einstellungen/FarbWahl';
import Umschalter from '@/components/foliendesigner/einstellungen/Umschalter';
import FormelEditor from '@/components/foliendesigner/einstellungen/FormelEditor';
import MedienEinstellungen from '@/components/foliendesigner/einstellungen/MedienEinstellungen';
import SymbolFreigabeOptionen from '@/components/foliendesigner/einstellungen/SymbolFreigabeOptionen';
import { SCHRIFTEN } from '@/lib/folienStil';
import { FORMATE, istText, schriftGroesse, formatSetzen } from '@/lib/folienText';

const FORMEN = {
  rechteck: ['form', 'Ecken', [['eckig', 'Eckig'], ['rund', 'Abgerundet']]],
  ellipse: ['form', 'Form', [['kreis', 'Kreis'], ['ellipse', 'Ellipse']]],
  dreieck: ['form', 'Form', [['gleich', 'Dreieck'], ['recht', 'Rechtwinklig']]],
  pfeil_duenn: ['spitze', 'Spitze', [['gefuellt', 'Gefüllt'], ['linie', 'Aus Linien']]],
  pfeil_breit: ['fuellung', 'Füllung', [['gefuellt', 'Gefüllt'], ['umriss', 'Nur Umriss']]],
};
const NAMEN = { ueberschrift: 'Überschrift', text: 'Text', bild: 'Bild', video: 'Video', link: 'Link', rechteck: 'Rechteck', ellipse: 'Ellipse', dreieck: 'Dreieck', linie: 'Linie', pfeil_duenn: 'Pfeil', pfeil_breit: 'Blockpfeil', formel: 'Formel', symbol: 'Symbol', schreibflaeche: 'Freie Schreibfläche' };

const Knopf = ({ aktiv, children, ...p }) => (
  <button {...p} className={`flex h-8 min-w-8 items-center justify-center rounded-md border px-2 text-xs ${aktiv ? 'border-primary bg-primary text-primary-foreground' : 'hover:bg-muted'}`}>{children}</button>
);
const Titel = ({ children }) => <p className="text-xs font-medium text-muted-foreground">{children}</p>;

function TextFelder({ el, setze }) {
  return (
    <>
      <div className="space-y-1.5">
        <Titel>Größe</Titel>
        <div className="flex gap-1.5">
          {FORMATE.map(([k, g, name]) => <Knopf key={k} aktiv={el.format === k} title={`${name} (${g})`} onClick={() => setze(formatSetzen(el, k))}>{k}</Knopf>)}
          <span className="flex items-center px-1 text-xs text-muted-foreground">{el.format ? '' : `eigene: ${Math.round(schriftGroesse(el))}`}</span>
        </div>
        <p className="text-[11px] text-muted-foreground">Ecke ziehen: Schrift wächst mit. Rand ziehen: nur breiter.</p>
      </div>
      <div className="flex gap-1.5">
        <Knopf aktiv={el.fett ?? el.typ === 'ueberschrift'} title="Fett" onClick={() => setze({ fett: !(el.fett ?? el.typ === 'ueberschrift') })}><Bold className="h-4 w-4" /></Knopf>
        <Knopf aktiv={(el.ausrichtung || 'left') === 'left'} title="Linksbündig" onClick={() => setze({ ausrichtung: 'left' })}><AlignLeft className="h-4 w-4" /></Knopf>
        <Knopf aktiv={el.ausrichtung === 'center'} title="Zentriert" onClick={() => setze({ ausrichtung: 'center' })}><AlignCenter className="h-4 w-4" /></Knopf>
        <Knopf aktiv={!!el.liste} title="Aufzählung (ein Punkt pro Zeile)" onClick={() => setze({ liste: !el.liste })}><List className="h-4 w-4" /></Knopf>
      </div>
      <Umschalter titel="Schrift" wert={el.schrift || 'standard'} setze={(v) => setze({ schrift: v })} optionen={SCHRIFTEN} />
      <FarbWahl wert={el.farbe} setze={(v) => setze({ farbe: v })} />
      <p className="text-[11px] text-muted-foreground">Doppelklick auf den Text: direkt auf der Folie schreiben.</p>
    </>
  );
}

/** Rechte Leiste des Folienfensters: was man mit dem gewählten Element tun kann. */
export default function ElementLeiste({ el, setze, onDuplizieren, onVorn, onHinten, onLoeschen }) {
  const f = FORMEN[el.typ];
  let felder = null;
  if (istText(el)) felder = <TextFelder el={el} setze={setze} />;
  else if (el.typ === 'bild') felder = <><MedienEinstellungen el={el} setze={setze} /><Umschalter titel="Bild im Kasten" wert={el.fuellen ? 'fuellen' : 'einpassen'} setze={(v) => setze({ fuellen: v === 'fuellen' })} optionen={[['einpassen', 'Ganz zeigen'], ['fuellen', 'Kasten füllen (zuschneiden)']]} /></>;
  else if (el.typ === 'video' || el.typ === 'link') felder = <MedienEinstellungen el={el} setze={setze} />;
  else if (f) felder = <><Umschalter titel={f[1]} optionen={f[2]} wert={el[f[0]]} setze={(v) => setze({ [f[0]]: v })} /><FarbWahl wert={el.farbe} setze={(v) => setze({ farbe: v })} /></>;
  else if (el.typ === 'linie') felder = <FarbWahl wert={el.farbe} setze={(v) => setze({ farbe: v })} />;
  else if (el.typ === 'formel') felder = <><FormelEditor teile={el.teile} setze={(teile) => setze({ teile })} />
    <div className="space-y-2"><Titel>Größe der Formel</Titel><Slider min={16} max={96} step={4} value={[el.groesse || 24]} onValueChange={([v]) => setze({ groesse: v })} /></div><FarbWahl wert={el.farbe} setze={(v) => setze({ farbe: v })} /></>;
  else if (el.typ === 'symbol') felder = <SymbolFreigabeOptionen el={el} setze={setze} />;
  else if (el.typ === 'schreibflaeche') felder = <p className="text-sm text-muted-foreground">Auf dem Schülergerät mit Stift beschreibbar. In „Ausprobieren“ kannst du die Schreibfläche testen.</p>;
  else felder = <p className="text-sm text-muted-foreground">Dieses ältere Element lässt sich hier nur verschieben, vergrößern oder löschen.</p>;

  return (
    <aside className="w-72 shrink-0 space-y-4 overflow-y-auto border-l bg-card p-4">
      <p className="font-semibold">{NAMEN[el.typ] || el.typ}</p>
      <div className="flex gap-1.5">
        <Knopf title="Duplizieren (Strg+D)" onClick={onDuplizieren}><Copy className="h-4 w-4" /></Knopf>
        <Knopf title="Nach vorn" onClick={onVorn}><BringToFront className="h-4 w-4" /></Knopf>
        <Knopf title="Nach hinten" onClick={onHinten}><SendToBack className="h-4 w-4" /></Knopf>
        <Knopf title="Löschen (Entf)" onClick={onLoeschen}><Trash2 className="h-4 w-4" /></Knopf>
      </div>
      {felder}
    </aside>
  );
}