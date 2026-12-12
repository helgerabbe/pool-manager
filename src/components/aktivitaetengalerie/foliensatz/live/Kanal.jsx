import React from 'react';

/**
 * Kanal zwischen Schülergeräten und Tafel (Etappe 7, Konzept „Folien“ → Ausprobieren).
 * Live-Vorlagen senden Meldungen ({ typ, daten }) und lesen sie; ohne Kanal (Galerie, bisheriges Live) arbeiten sie
 * wie bisher für sich. ProbeKanal hält alles im Speicher des Folienfensters; der Live-Modus (Etappe 8) kann
 * denselben Kontext später mit echten Geräten füllen.
 * Wert: { meldungen: [{ id, typ, von, daten, zeit }], senden(typ, daten), ich, teilnehmer: [Namen] }
 */
export const KanalKontext = React.createContext(null);
export const useKanal = () => React.useContext(KanalKontext);

/** Neueste Meldung je Schüler zu einem Typ: { Name: daten }. */
export function neuesteJe(meldungen, typ) {
  const je = {};
  (meldungen || []).forEach((m) => { if (m.typ === typ) je[m.von] = m.daten; });
  return je;
}

let zaehler = 1;

/** Probelauf im Folienfenster: ein simulierter Klassenraum mit wenigen Schülern, nichts wird gespeichert. */
export function ProbeKanal({ ich, teilnehmer, meldungen, setMeldungen, children }) {
  const wert = React.useMemo(() => ({
    meldungen, ich, teilnehmer,
    senden: (typ, daten) => setMeldungen((l) => [...l, { id: zaehler++, typ, von: ich, daten, zeit: Date.now() }]),
  }), [meldungen, ich, teilnehmer, setMeldungen]);
  return <KanalKontext.Provider value={wert}>{children}</KanalKontext.Provider>;
}
