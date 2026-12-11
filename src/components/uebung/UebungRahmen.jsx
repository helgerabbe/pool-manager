import React from 'react';
import { seitenDokument } from '@/lib/uebungLaufzeit';

/**
 * Zeigt eine Übungsseite abgeschottet (iframe, nur Skripte erlaubt) und verbindet sie mit der App (Etappe 5).
 * schueler = { name, gruppe, rolle, niveau }; onEreignis(nachricht) bekommt fortschritt, ergebnis, fertig, produkt, fehler.
 * neustart ändern = Seite neu laden (z. B. nach geändertem Inhalt).
 */
export default function UebungRahmen({ seite, schueler, onEreignis, neustart = 0, className = '' }) {
  const ref = React.useRef(null);
  const ereignis = React.useRef(onEreignis);
  ereignis.current = onEreignis;
  const doc = React.useMemo(() => seitenDokument(seite?.html), [seite?.html]);
  const startDaten = React.useRef(null);
  startDaten.current = { schueler: schueler || { name: 'Vorschau' }, inhalt: seite?.inhalt || { aufgaben: [] }, seite: { name: seite?.name, art: seite?.art } };

  React.useEffect(() => {
    const hoeren = (e) => {
      const n = e.data || {};
      if (n.quelle !== 'uebung' || e.source !== ref.current?.contentWindow) return;
      if (n.typ === 'bereit') e.source.postMessage({ quelle: 'uebung', typ: 'start', ...startDaten.current }, '*');
      else ereignis.current?.(n);
    };
    window.addEventListener('message', hoeren);
    return () => window.removeEventListener('message', hoeren);
  }, []);

  return (
    <iframe
      key={`${neustart}-${JSON.stringify(seite?.inhalt || {}).length}`}
      ref={ref}
      title={seite?.name || 'Übung'}
      sandbox="allow-scripts"
      srcDoc={doc}
      className={`h-full w-full rounded-xl border bg-[#F7F5F0] ${className}`}
    />
  );
}
