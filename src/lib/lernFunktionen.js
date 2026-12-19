// Didaktische Funktion, nicht Stundenform, Methodenphase, Sozialform oder Folientyp.
export const LERN_FUNKTIONSKATALOG = [
  ['frage', 'Frage entdecken', 'Ein Phänomen, einen Widerspruch oder eine offene Frage wahrnehmen.'],
  ['erarbeiten', 'Herausfinden & verstehen', 'Etwas erschließen, selbst entdecken oder anhand eines Beispiels nachvollziehen.'],
  ['ueben', 'Üben & festigen', 'Bekanntes wiederholen und mit Aufgaben oder Rückmeldung sicherer werden.'],
  ['transfer', 'Neu anwenden', 'In einem anderen Kontext selbst erkennen, welches Wissen oder Verfahren hilft.'],
  ['sichern', 'Ergebnisse festhalten', 'Wesentliches bündeln: etwa eine Regel, Deutung oder ein begründetes Urteil.'],
  ['diagnose', 'Lernstand prüfen', 'Sichtbar machen, was schon gelingt und was als Nächstes gebraucht wird.'],
  ['gestalten', 'Gestalten', 'Nach Kriterien ein eigenes Produkt entwickeln oder überarbeiten.'],
  ['rueckmeldung', 'Zeigen & Rückmeldung geben', 'Arbeit vorstellen und anhand von Kriterien Rückmeldung nutzen.'],
  ['reflexion', 'Zurückblicken', 'Den Lernweg, die Strategie oder den eigenen nächsten Schritt reflektieren.'],
];
export const LERN_FUNKTIONS_IDS = LERN_FUNKTIONSKATALOG.map(([id]) => id);