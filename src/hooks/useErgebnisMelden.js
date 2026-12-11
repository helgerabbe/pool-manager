import React from 'react';
import { base44 } from '@/api/base44Client';
import { loeschDatum } from '@/lib/speicherfristen';

/**
 * Schreibt die Nachrichten einer Übungsseite (Schnittstelle window.Uebung) in ein UebungErgebnis (Etappe 5).
 * Ein Datensatz je Schüler und Seite; beim Anlegen bekommt er sein Löschdatum (Speicherfristen).
 * kopf = { uebung_id, seite_id, stunde_id, raum_id, lehrer_email, schueler_name, schueler_email, gruppe, rolle, art }
 * Gibt onEreignis zurück; Fehler der Seite gehen an onFehler.
 */
export default function useErgebnisMelden(kopf, { onFehler, aktiv = true } = {}) {
  const stand = React.useRef(null);
  const id = React.useRef(null);
  const kette = React.useRef(Promise.resolve());
  const kopfRef = React.useRef(kopf); kopfRef.current = kopf;
  const aktivRef = React.useRef(aktiv); aktivRef.current = aktiv;
  const fehlerRef = React.useRef(onFehler); fehlerRef.current = onFehler;

  // Neue Seite oder neuer Schüler: neuer Datensatz.
  React.useEffect(() => { stand.current = null; id.current = null; }, [kopf.uebung_id, kopf.seite_id, kopf.schueler_name]);

  // patchOderFn: Objekt oder (alter Stand) => Objekt; läuft der Reihe nach, damit schnelle Nachrichten sich nicht überschreiben.
  const speichern = (patchOderFn) => {
    if (!aktivRef.current) return;
    kette.current = kette.current.then(async () => {
      const alt = stand.current || { aufgaben: [], fertig: false };
      const patch = typeof patchOderFn === 'function' ? patchOderFn(alt) : patchOderFn;
      const neu = { ...alt, ...patch };
      stand.current = neu;
      if (!id.current) {
        const k = kopfRef.current;
        const r = await base44.entities.UebungErgebnis.create({ ...k, ...neu, loeschen_am: loeschDatum(k.art || 'uebung') });
        id.current = r.id;
      } else {
        await base44.entities.UebungErgebnis.update(id.current, patch);
      }
    }).catch(() => {});
  };

  return React.useCallback((n) => {
    if (n.typ === 'fehler') { fehlerRef.current?.(n.text); return; }
    if (n.typ === 'fortschritt') speichern({ schritt: n.schritt, schritte: n.schritte });
    if (n.typ === 'fertig') speichern({ fertig: true });
    if (n.typ === 'produkt') speichern({ produkt: n.text });
    if (n.typ === 'ergebnis') {
      const eintrag = { id: n.aufgabe, richtig: n.richtig, versuche: n.versuche, hilfe: n.hilfe };
      speichern((alt) => ({ aufgaben: [...(alt.aufgaben || []).filter((a) => a.id !== n.aufgabe), eintrag] }));
    }
  }, []);
}
