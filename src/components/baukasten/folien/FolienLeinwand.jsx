import React from 'react';
import ElementInhalt from '@/components/foliendesigner/ElementInhalt';
import { textStil } from '@/components/foliendesigner/TextInhalt';
import { istDrehbar } from '@/components/foliendesigner/DrehGriff';
import { FOLIE_B, FOLIE_H } from '@/lib/kiFoliensatz';
import { CI_GRUND, CI_FOLIENTYPEN } from '@/lib/folienCI';
import { istText, skalieren } from '@/lib/folienText';
import { schriftKlasse } from '@/lib/folienStil';

// Wie ein Element mit der Ecke wächst: Text und Bilder gleichmäßig, Linien nur in der Länge, Formen frei.
const NUR_BREITE = ['linie', 'pfeil_duenn'];
const GLEICHMAESSIG = ['bild', 'symbol', 'formel'];
const FANG = 8; // Abstand, ab dem ein Element an der Mittellinie einrastet

/** Passt eine 16:9-Fläche in den verfügbaren Platz ein und liefert ihre Breite. */
export function useEinpassen() {
  const ref = React.useRef(null);
  const [breite, setBreite] = React.useState(0);
  React.useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      setBreite(Math.max(0, Math.min(width, (height * 16) / 9)));
    });
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, breite];
}

/**
 * Leinwand des Folienfensters (Konzept „Folien“): arbeitet in Folienkoordinaten (1024 × 576) und wird auf den
 * Platz skaliert. Element ziehen = verschieben (rastet an den Mittellinien ein); Ecke = größer/kleiner (Text: Schrift
 * wächst mit); rechter Rand bei Text = nur breiter (Zeilen umbrechen neu); Doppelklick auf Text = direkt tippen.
 * aendern(fn, art): art 'still' = Teil einer schon gemerkten Geste, 'mess' = stille Höhenkorrektur.
 */
export default function FolienLeinwand({ elemente, folientyp, gewaehlt, setGewaehlt, bearbeite, setBearbeite, aendern, merke, onAblegen }) {
  const [platz, breite] = useEinpassen();
  const faktor = breite / FOLIE_B || 1;
  const typ = CI_FOLIENTYPEN[folientyp];
  const drop = (e) => {
    const typNeu = e.dataTransfer.getData('folienwerkzeug');
    if (!typNeu) return;
    e.preventDefault();
    const r = e.currentTarget.getBoundingClientRect();
    onAblegen?.(typNeu, (e.clientX - r.left) / faktor, (e.clientY - r.top) / faktor);
  };
  return (
    <div ref={platz} className="flex h-full w-full items-center justify-center">
      <div onPointerDown={() => { setGewaehlt(null); setBearbeite(null); }} onDragOver={(e) => e.preventDefault()} onDrop={drop}
        className="relative overflow-hidden rounded-lg shadow-lg ring-1 ring-border" style={{ width: breite, height: (breite * 9) / 16, background: CI_GRUND.hintergrund, color: CI_GRUND.text }}>
        {/* Rahmen (Schul-CI): nicht auswählbar */}
        {typ && <div className="pointer-events-none absolute -right-[8%] -top-[14%] aspect-square w-[24%] rounded-full" style={{ background: typ.farbe }} />}
        <div className="absolute left-0 top-0 origin-top-left" style={{ width: FOLIE_B, height: FOLIE_H, transform: `scale(${faktor})` }}>
          {!elemente.length && <p className="pointer-events-none absolute inset-0 flex items-center justify-center text-2xl text-[#9AA1AE]">Leere Folie: links ein Element wählen</p>}
          <ElementSchicht elemente={elemente} faktor={faktor} gewaehlt={gewaehlt} setGewaehlt={setGewaehlt} bearbeite={bearbeite} setBearbeite={setBearbeite} aendern={aendern} merke={merke} />
        </div>
      </div>
    </div>
  );
}

/**
 * Bearbeitbare Elemente in Folienkoordinaten (1024 × 576), schon skaliert eingebettet (faktor = Bildschirm je Folienpunkt).
 * Wird von der freien Folie und von der freien Ebene über Vorlagen benutzt (VorlageRahmen im Folienfenster).
 */
export function ElementSchicht({ elemente, faktor, gewaehlt, setGewaehlt, bearbeite, setBearbeite, aendern, merke }) {
  const [linien, setLinien] = React.useState({ v: false, h: false });
  const inhalt = React.useRef({});

  // Textkästen sind so hoch wie ihr Text: Höhe nach jedem Zeichnen nachmessen (still, ohne Rückgängig-Schritt).
  React.useLayoutEffect(() => {
    const neu = [];
    elemente.forEach((el) => {
      const n = istText(el) && inhalt.current[el.id];
      if (n && n.offsetHeight && Math.abs(n.offsetHeight - el.h) > 1) neu.push([el.id, n.offsetHeight]);
    });
    if (neu.length) aendern((l) => l.map((x) => { const k = neu.find(([id]) => id === x.id); return k ? { ...x, h: k[1] } : x; }), 'mess');
  });

  const ziehen = (e, el, art) => {
    if (e.button !== 0) return;
    e.preventDefault(); e.stopPropagation();
    setGewaehlt(el.id);
    if (bearbeite && bearbeite !== el.id) setBearbeite(null);
    const sx = e.clientX, sy = e.clientY;
    let gemerkt = false;
    const bewegen = (m) => {
      const dx = (m.clientX - sx) / faktor, dy = (m.clientY - sy) / faktor;
      if (!gemerkt) { if (Math.abs(dx) + Math.abs(dy) < 3) return; merke(); gemerkt = true; }
      let patch;
      if (art === 'ziehen') {
        let x = el.x + dx, y = el.y + dy;
        const v = Math.abs(x + el.b / 2 - FOLIE_B / 2) < FANG, h = Math.abs(y + el.h / 2 - FOLIE_H / 2) < FANG;
        if (v) x = FOLIE_B / 2 - el.b / 2;
        if (h) y = FOLIE_H / 2 - el.h / 2;
        setLinien({ v, h });
        patch = { x: Math.round(x), y: Math.round(y) };
      } else if (art === 'rand') {
        patch = { b: Math.round(Math.min(Math.max(60, el.b + dx), FOLIE_B)) };
      } else if (istText(el)) {
        patch = skalieren(el, el.b + dx);
      } else if (NUR_BREITE.includes(el.typ)) {
        patch = { b: Math.round(Math.max(30, el.b + dx)) };
      } else if (GLEICHMAESSIG.includes(el.typ) || (el.typ === 'ellipse' && el.form === 'kreis')) {
        const b = Math.max(30, el.b + dx);
        patch = { b: Math.round(b), h: Math.round((el.h * b) / el.b) };
      } else {
        patch = { b: Math.round(Math.max(20, el.b + dx)), h: Math.round(Math.max(20, el.h + dy)) };
      }
      aendern((l) => l.map((x) => (x.id === el.id ? { ...x, ...patch } : x)), 'still');
    };
    const ende = () => { setLinien({ v: false, h: false }); window.removeEventListener('pointermove', bewegen); window.removeEventListener('pointerup', ende); };
    window.addEventListener('pointermove', bewegen); window.addEventListener('pointerup', ende);
  };

  const griff = 12 / faktor;
  return (
    <>
      {linien.v && <div className="pointer-events-none absolute inset-y-0 left-1/2 z-10 border-l border-dashed border-pink-500" />}
      {linien.h && <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 border-t border-dashed border-pink-500" />}
      {elemente.map((el) => {
        const aktiv = gewaehlt === el.id;
        const text = istText(el);
        const tippt = bearbeite === el.id && text;
        return (
          <div key={el.id} onPointerDown={(e) => !tippt && ziehen(e, el, 'ziehen')}
            onDoubleClick={(e) => { e.stopPropagation(); if (text) { merke(); setBearbeite(el.id); } }}
            style={{ left: el.x, top: el.y, width: el.b, height: text ? undefined : el.h, outline: aktiv ? `${2 / faktor}px solid #2563eb` : undefined, outlineOffset: 4 / faktor,
              transform: istDrehbar(el) && el.drehung ? `rotate(${el.drehung}deg)` : undefined }}
            className={`pointer-events-auto absolute flex items-center justify-center ${tippt ? 'cursor-text' : 'cursor-move'} ${aktiv ? '' : 'hover:outline-dashed hover:outline-1 hover:outline-blue-400'}`}>
            {tippt ? (
              <Tippfeld el={el} onText={(t) => aendern((l) => l.map((x) => (x.id === el.id ? { ...x, inhalt: t } : x)), 'still')}
                onFertig={() => setBearbeite(null)} refFn={(n) => { inhalt.current[el.id] = n; }} />
            ) : (
              <div ref={text ? (n) => { inhalt.current[el.id] = n; } : undefined} className={`pointer-events-none flex w-full items-center justify-center ${text ? '' : 'h-full'}`}>
                <ElementInhalt el={el} />
              </div>
            )}
            {aktiv && !tippt && (
              <span onPointerDown={(e) => ziehen(e, el, 'ecke')} title={text ? 'Ziehen: Text wird größer oder kleiner' : 'Größe ändern'}
                className="absolute rounded-sm border-blue-600 bg-white" style={{ width: griff, height: griff, right: -griff / 2 - 4 / faktor, bottom: -griff / 2 - 4 / faktor, borderWidth: 2 / faktor, cursor: 'nwse-resize' }} />
            )}
            {aktiv && !tippt && text && (
              <span onPointerDown={(e) => ziehen(e, el, 'rand')} title="Ziehen: Kasten breiter, Schrift bleibt"
                className="absolute top-1/2 -translate-y-1/2 rounded-full border-blue-600 bg-white" style={{ width: griff * 0.7, height: griff * 2, right: -griff * 0.35 - 4 / faktor, borderWidth: 2 / faktor, cursor: 'ew-resize' }} />
            )}
          </div>
        );
      })}
    </>
  );
}

/** Direkt auf der Folie tippen: Textfeld im gleichen Stil wie der Text, wächst mit dem Inhalt. */
function Tippfeld({ el, onText, onFertig, refFn }) {
  const ref = React.useRef(null);
  const anpassen = () => { const n = ref.current; if (n) { n.style.height = 'auto'; n.style.height = `${n.scrollHeight}px`; } };
  React.useLayoutEffect(anpassen);
  React.useEffect(() => { const n = ref.current; n?.focus(); n?.select(); }, []);
  return (
    <textarea ref={(n) => { ref.current = n; refFn(n); }} value={el.inhalt || ''} rows={1}
      onChange={(e) => onText(e.target.value)} onBlur={onFertig} onPointerDown={(e) => e.stopPropagation()}
      onKeyDown={(e) => { e.stopPropagation(); if (e.key === 'Escape') onFertig(); }}
      placeholder={el.liste ? 'Ein Punkt pro Zeile' : 'Text'}
      className={`block w-full resize-none overflow-hidden bg-transparent p-0 outline-none ${schriftKlasse(el.schrift)}`} style={textStil(el)} />
  );
}
