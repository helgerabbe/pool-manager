import React from 'react';
import { GripVertical, Lock, ImagePlus } from 'lucide-react';
import { useSignedUrl } from '@/hooks/useSignedUrl';

/**
 * Griffe der Vorlagenfolien (Etappe 7, Konzept „Folien“, Weg B): Vorlagen zeichnen sich weiter selbst, benennen aber
 * ihre Texte (Feld), ihr Bild (BildGriff) und ihre Funktionsteile (Funktionsfeld). Gespeichert wird beim Namen:
 * Texte in folie[name], Verschiebungen in folie.lage[ansicht][name] = { x, y, s } (Folienpunkte, s = Größe).
 * Ohne GriffKontext (Live, Vorschau) zeigen sie nur an und lassen den Seitenaufbau unverändert;
 * im Folienfenster (GriffKontext) sind sie umrandet, anklickbar und verschiebbar.
 */
export const GriffKontext = React.createContext(null);
export const AnsichtKontext = React.createContext('lehrer');

const lageVon = (f, ansicht, name) => f?.lage?.[ansicht]?.[name];
export const lageStil = (lage) => (lage ? { translate: `${lage.x || 0}px ${lage.y || 0}px`, ...(lage.s && lage.s !== 1 ? { scale: String(lage.s) } : {}) } : undefined);

// Meldet einen Griff im Folienfenster an (für die Liste rechts); melde ist dort stabil.
function useMelden(k, eintrag) {
  const melde = k?.melde;
  const { name, art, label } = eintrag;
  React.useEffect(() => (melde ? melde({ ...eintrag }) : undefined), [melde, name, art, label]); // eslint-disable-line react-hooks/exhaustive-deps
}

// Ziehen in Folienpunkten: Bildschirmweg geteilt durch die Skalierung des Elements (ohne seine eigene Größe s).
function verschieben(e, knoten, lage, onLage, merke) {
  if (e.button !== 0 || !knoten) return;
  e.preventDefault(); e.stopPropagation();
  const r = knoten.getBoundingClientRect();
  const massstab = r.width / ((knoten.offsetWidth || 1) * (lage?.s || 1)) || 1;
  const sx = e.clientX, sy = e.clientY, x0 = lage?.x || 0, y0 = lage?.y || 0;
  let gemerkt = false;
  const bewegen = (m) => {
    const dx = (m.clientX - sx) / massstab, dy = (m.clientY - sy) / massstab;
    if (!gemerkt) { if (Math.abs(dx) + Math.abs(dy) < 3) return; merke(); gemerkt = true; }
    onLage({ ...lage, x: Math.round(x0 + dx), y: Math.round(y0 + dy) });
  };
  const ende = () => { window.removeEventListener('pointermove', bewegen); window.removeEventListener('pointerup', ende); };
  window.addEventListener('pointermove', bewegen); window.addEventListener('pointerup', ende);
}

const Ziehgriff = ({ onPointerDown }) => (
  <span contentEditable={false} onPointerDown={onPointerDown} title="Verschieben"
    className="absolute -left-9 top-1/2 z-20 flex h-8 w-7 -translate-y-1/2 cursor-move select-none items-center justify-center rounded-md bg-blue-600 text-white shadow">
    <GripVertical className="h-5 w-5" />
  </span>
);

/**
 * Ein Text der Vorlage. render = eigene Darstellung (z. B. automatisch eingepasster Text); dann wird nicht auf der
 * Folie getippt, sondern in der Liste rechts. vorgabe = Text, solange die Folie noch keinen eigenen hat.
 * liste = der Wert ist eine Liste von Zeilen (z. B. Aussagen, Orte); bearbeitet zeilenweise rechts, render nötig.
 */
export function Feld({ f, name, as: Tag = 'p', className = '', style, label, platzhalter = '', vorgabe, render, liste }) {
  const k = React.useContext(GriffKontext);
  const ansicht = React.useContext(AnsichtKontext);
  const ref = React.useRef(null);
  const gemerkt = React.useRef(false);
  const wert = f?.[name] ?? vorgabe ?? (liste ? [] : '');
  const lage = lageVon(f, ansicht, name);
  const aktiv = !!k && k.gewaehlt === name;
  // Text beim Start des Tippens einfrieren: React zeichnet währenddessen nicht nach (sonst springt der Cursor).
  const anfang = React.useRef(wert);
  if (!aktiv) anfang.current = wert;
  React.useEffect(() => { if (!aktiv) gemerkt.current = false; }, [aktiv]);
  useMelden(k, { name, art: 'text', label: label || name, platzhalter, vorgabe, liste: !!liste });
  if (!k) {
    if (render) return lage ? <div style={lageStil(lage)}>{render(wert)}</div> : render(wert);
    return <Tag className={className} style={lage ? { ...style, ...lageStil(lage) } : style}>{wert}</Tag>;
  }
  const leer = liste ? !wert.length : !String(wert).trim();
  // Jede Eingabe sofort übernehmen (ein Rückgängig-Schritt je Bearbeitung). Während des Tippens bleibt das Element
  // stehen; danach wird es neu aufgebaut (key), damit es genau den gespeicherten Text zeigt.
  const eingabe = (e) => {
    const t = e.currentTarget.innerText.replace(/\n+$/, '');
    if (!gemerkt.current) { k.merke(); gemerkt.current = true; }
    k.feldSetzen(name, t, true);
  };
  return (
    <Tag key={aktiv ? 'tippt' : `zeigt:${wert}`} ref={ref} data-platzhalter={platzhalter || label}
      className={`${className} relative cursor-text rounded-sm ${aktiv ? 'outline outline-[3px] outline-blue-600' : 'outline-dashed outline-2 outline-blue-400/60 hover:outline-blue-600'} ${leer && !render ? 'min-w-[8em] empty:before:text-[#9AA1AE] empty:before:content-[attr(data-platzhalter)]' : ''}`}
      style={{ ...style, ...lageStil(lage), outlineOffset: 6 }}
      onPointerDown={(e) => { e.stopPropagation(); if (!aktiv) k.waehle(name); }}
      contentEditable={!render && aktiv} suppressContentEditableWarning onInput={render ? undefined : eingabe}
      onKeyDown={(e) => { e.stopPropagation(); if (e.key === 'Escape') e.currentTarget.blur(); }}>
      {render ? render(liste || !leer ? wert : platzhalter) : aktiv ? anfang.current : wert}
      {aktiv && <Ziehgriff onPointerDown={(e) => verschieben(e, ref.current, lage, (l) => k.lageSetzen(name, l), k.merke)} />}
    </Tag>
  );
}

/** Ein Funktionsteil (z. B. Weiter-Knopf, Mitschrift, Anmeldezähler): nur verschieben und vergrößern. */
export function Funktionsfeld({ f, name, label, className = '', children }) {
  const k = React.useContext(GriffKontext);
  const ansicht = React.useContext(AnsichtKontext);
  const ref = React.useRef(null);
  const lage = lageVon(f, ansicht, name);
  useMelden(k, { name, art: 'funktion', label });
  if (!k) return lage ? <div className={className} style={lageStil(lage)}>{children}</div> : children;
  const aktiv = k.gewaehlt === name;
  return (
    <div ref={ref} className={`${className} relative cursor-move rounded-lg ${aktiv ? 'outline outline-[3px] outline-blue-600' : 'outline-dashed outline-2 outline-slate-400 hover:outline-slate-600'}`}
      style={{ ...lageStil(lage), outlineOffset: 6 }}
      onPointerDown={(e) => { k.waehle(name); verschieben(e, ref.current, lage, (l) => k.lageSetzen(name, l), k.merke); }}>
      <div className="pointer-events-none">{children}</div>
      <span className="pointer-events-none absolute -top-3 right-2 z-20 flex items-center gap-1 whitespace-nowrap rounded-full bg-slate-700 px-1.5 text-[10px] font-medium leading-4 text-white"><Lock className="h-2.5 w-2.5" />{label}</span>
    </div>
  );
}

/** Das Bild einer Vorlage (öffentliche Adresse oder hochgeladene Datei); kein Beispielbild mehr. */
export function BildGriff({ f, name = 'bild', label = 'Bild', className = '', style, leer }) {
  const k = React.useContext(GriffKontext);
  const ansicht = React.useContext(AnsichtKontext);
  const ref = React.useRef(null);
  const quelle = f?.[name] || null;
  const { url } = useSignedUrl(quelle);
  const lage = lageVon(f, ansicht, name);
  useMelden(k, { name, art: 'bild', label });
  if (!k) return url ? <img src={url} alt="" className={className} style={lage ? { ...style, ...lageStil(lage) } : style} /> : (leer || null);
  const aktiv = k.gewaehlt === name;
  const rand = aktiv ? 'outline outline-[3px] outline-blue-600' : 'outline-dashed outline-2 outline-blue-400/60 hover:outline-blue-600';
  if (!url) return !leer ? null : (
    <div onPointerDown={(e) => { e.stopPropagation(); k.waehle(name); }} className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#9AA1AE] p-6 text-xl text-[#9AA1AE] ${aktiv ? rand : ''}`}>
      <ImagePlus className="h-7 w-7" /> {label} (optional): rechts hinzufügen
    </div>
  );
  return (
    <img ref={ref} src={url} alt="" draggable={false} className={`${className} cursor-move ${rand}`} style={{ ...style, ...lageStil(lage), outlineOffset: 4, pointerEvents: 'auto' }}
      onPointerDown={(e) => { k.waehle(name); verschieben(e, ref.current, lage, (l) => k.lageSetzen(name, l), k.merke); }} />
  );
}
