import React, { useState } from 'react';
import KartenTablet from './kartenabfrage/KartenTablet';
import KartenTafel from './kartenabfrage/KartenTafel';

const START = [
  { t: 'Ein Junge reist allein', n: 'Mia' }, { t: 'Es geht um Freundschaft', n: 'Ben' },
  { t: 'Spielt am Meer', n: 'Lea' }, { t: 'Jemand hat Angst', n: 'Tom' },
];

/** Interaktive Aufgabenfolie Digitale Kartenabfrage: Karten schreiben (Tablet), verdeckter Stapel und Clustern (Tafel). */
// folie = echte Folie (Etappe 7): eigene Leitfrage, Stapel startet leer (keine Beispielkarten).
export default function KartenabfrageBild({ ansicht, folie }) {
  const [stapel, setStapel] = useState(folie ? [] : START);
  if (ansicht === 'schueler') return <KartenTablet f={folie} onSenden={(t) => setStapel([...stapel, { t, n: 'Du' }])} />;
  return <KartenTafel f={folie} stapel={stapel} setStapel={setStapel} />;
}