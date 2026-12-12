import React, { useState } from 'react';
import KartenTablet from './kartenabfrage/KartenTablet';
import KartenTafel from './kartenabfrage/KartenTafel';
import { useKanal } from '../live/Kanal';

const START = [
  { t: 'Ein Junge reist allein', n: 'Mia' }, { t: 'Es geht um Freundschaft', n: 'Ben' },
  { t: 'Spielt am Meer', n: 'Lea' }, { t: 'Jemand hat Angst', n: 'Tom' },
];

/** Interaktive Aufgabenfolie Digitale Kartenabfrage: Karten schreiben (Tablet), verdeckter Stapel und Clustern (Tafel). */
// folie = echte Folie (Etappe 7): eigene Leitfrage, Stapel startet leer (keine Beispielkarten).
export default function KartenabfrageBild({ ansicht, folie }) {
  const kanal = useKanal();
  const [stapel, setStapel] = useState(folie ? [] : START);
  // Mit Kanal (Ausprobieren, später Live): Karten der Schüler landen verdeckt im Stapel der Tafel.
  const gesehen = React.useRef(new Set());
  React.useEffect(() => {
    if (!kanal) return;
    const neu = kanal.meldungen.filter((m) => m.typ === 'karte' && !gesehen.current.has(m.id));
    if (!neu.length) return;
    neu.forEach((m) => gesehen.current.add(m.id));
    setStapel((s) => [...s, ...neu.map((m) => ({ t: m.daten.t, n: m.von }))]);
  }, [kanal]);
  if (ansicht === 'schueler') return <KartenTablet f={folie} onSenden={(t) => (kanal ? kanal.senden('karte', { t }) : setStapel([...stapel, { t, n: 'Du' }]))} />;
  return <KartenTafel f={folie} stapel={stapel} setStapel={setStapel} />;
}