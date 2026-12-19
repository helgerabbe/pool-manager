import React from 'react';
import { LERN_FUNKTIONSKATALOG } from '@/lib/lernFunktionen';
import LernFunktionsZeichen from '@/components/foliendesigner/LernFunktionsZeichen';

const STICHPROBEN = [
  ['Blitzlicht', 'Leitfrage, Satzanfang und Plenum reichen. Je nach Zweck Lernstand prüfen oder zurückblicken.'],
  ['Concept Cartoons', 'Impulsbild, Vermutungen und Sicherung sind da. Eine feste Bildvorlage für gleichwertige Figurenstimmen mit Sprechblasen fehlt.'],
  ['Placemat digital', 'Auftrag, Sozialform und Teamvorschlag sind abgedeckt. Einzelarbeit und Teamgespräch können derselben Lernfunktion dienen; die Sicherung kann eine neue Funktion markieren.'],
  ['Gruppenpuzzle', 'Raum-, Rollen- und Rundenfolien reichen zur Anleitung. Für eine durchgängig digitale Durchführung fehlen der feste Wechsel Stammgruppe ↔ Expertengruppe und rollenbezogene Materialien im selben Ablauf.'],
  ['Peer Instruction', 'Auftrag und Abstimmung sind beschrieben. Für den digitalen Ablauf fehlt ein durchgängiger, gekoppelter Vergleich zweier Abstimmungsrunden mit Freigabe der Ergebnisse.'],
  ['Galeriegang', 'Raum- und Rundenfolie decken die Wege ab. Digital fehlt die durchgängige Verbindung von Exponat, Kriterien, Rückmeldung und Überarbeitung.'],
];

export default function LernFunktionsKonzept() {
  return <section className="w-full max-w-4xl space-y-4 rounded-xl border bg-card p-4 text-left">
    <div className="space-y-1">
      <h3 className="font-display text-base font-semibold">Lernfunktion in der Kopfleiste</h3>
      <p className="text-sm text-muted-foreground">Das Zeichen beantwortet „Wozu machen wir das jetzt?“. Sozialform und Timer beantworten „Wie und wie lange?“. Eine Lernfunktion kann mehrere Folien tragen, wiederkehren oder fehlen. Keine Pflichtabfolge: Eine Übungsstunde darf mit Üben beginnen; ein Transfer kann neue Fragen auslösen. Reine Regiefolien bleiben in der Regel ohne Zeichen.</p>
      <p className="text-sm text-muted-foreground">Die vier Grundfunktionen passen besonders zu induktiver und deduktiver Erarbeitung: Der Weg zum Verstehen kann Entdecken oder Vormachen sein. Üben geschieht mit vertrauten Aufgaben; Transfer verlangt eine neue Situation, in der Lernende das passende Vorgehen selbst erkennen. Sicherung, Diagnose, Gestaltung, Präsentation mit Rückmeldung und Reflexion sind eigene Funktionen, nicht bloß Varianten von Transfer.</p>
      <p className="text-sm text-muted-foreground">„Frage entdecken“ markiert eine offene Frage, kein Defizit der Lernenden. „Neu anwenden“ setzt keine vollständige Automatisierung voraus: Bei Bedarf darf die Klasse zur Erklärung oder Übung zurückkehren.</p>
      <p className="text-sm text-muted-foreground">Pro Vorlagenfolie höchstens ein festes Symbol mit Text. Die Lehrkraft entscheidet, ob es erscheint. Grafikvarianten können später die Darstellung wechseln, ohne Bedeutung, Position oder Bedienung zu ändern.</p>
    </div>
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {LERN_FUNKTIONSKATALOG.map(([id, , text]) => <li key={id} className="space-y-1"><LernFunktionsZeichen funktion={id} /><p className="text-xs text-muted-foreground">{text}</p></li>)}
    </ul>
    <div className="space-y-2 border-t pt-3">
      <h4 className="text-sm font-semibold">Methoden-Stichprobe: Was trägt, was fehlt?</h4>
      <dl className="space-y-2 text-sm">{STICHPROBEN.map(([name, text]) => <div key={name}><dt className="inline font-semibold">{name}: </dt><dd className="inline text-muted-foreground">{text}</dd></div>)}</dl>
    </div>
  </section>;
}