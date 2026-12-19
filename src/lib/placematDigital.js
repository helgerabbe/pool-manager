const phase = (titel, sozialform, minuten, methodisch, inhalt, tun, weiter, vereinfachen) => ({
  vorlage: 'phase', folientyp: 'aufgabe', kanal: 'digital', freigabe: 'lehrkraft',
  titel, sozialform, minuten, leise: sozialform === 'EA', methodisch, inhalt,
  regie: { tun, weiter, vereinfachen },
});

export const PLACEMAT_DIGITAL = {
  id: 'placemat-digital', name: 'Placemat digital', thema: 'Weniger Müll in der Schule · geführt in Klasse 8, Standard ab Klasse 9',
  vorbereiten: 'Drei- oder Vierergruppen bilden, pro Person ein Gerät und ein Außenfeld vorsehen. Eine Person schreibt fürs Team ins Mittelfeld. Geführt: „in einer Woche umsetzbar“ als Kriterium vorgeben. Standard: Die Gruppe legt ihr Kriterium selbst fest.',
  folien: [
    phase('Welche Ideen hast du?', 'EA', 2, 'Schreib leise in dein eigenes Feld.\nDie Ideen der anderen bleiben zunächst verborgen.', 'Wie können wir in unserer Schule weniger Einwegmüll verursachen?\nNotiere zwei Ideen.',
      'Prüfe, ob alle im richtigen Team sind. Die Tafel zeigt nur Auftrag und Zeit, keine Namen oder Texte. Gib den Austausch erst auf dein Signal frei.',
      'Alle im Team haben mindestens eine Idee festgehalten. Frage bei fehlenden Beiträgen nach, bevor du umschaltest.',
      'Eine Idee genügt. Fehlt ein Gerät, sammelt die Person zunächst auf Papier und liest ihre Idee erst im Austausch vor.'),
    phase('Einigt euch auf eine Idee', 'GA', 5, 'Lest reihum alle Außeneinträge.\nDie Schreibperson hält eure begründete Wahl in der Mitte fest.', 'Welche Idee können wir in einer Woche ausprobieren?\nSchreibt einen Vorschlag mit Begründung.',
      'Mit der Freigabe werden die Außenfelder nur im eigenen Team sichtbar und nicht mehr bearbeitet. Nur die Schreibperson bearbeitet das Mittelfeld. Alle müssen gehört werden.',
      'Ein Vorschlag mit Begründung steht im Mittelfeld. Wenn die Gruppe sich nicht einigt, sind zwei begründete Alternativen zulässig.',
      'Gib den Satzanfang „Wir schlagen … vor, weil …“ oder lass das Team zwei Ideen nach einem vorgegebenen Kriterium vergleichen.'),
    phase('Was wollen wir ausprobieren?', 'PL', 4, 'Wir vergleichen die freigegebenen Teamvorschläge.\nDie einzelnen Notizen bleiben im Team.', 'Welche zwei Ideen könnten wir zuerst erproben?\nNennt zu jeder eine Voraussetzung.',
      'Sichte zuerst die Mittelfelder. Schalte ausgewählte Teamvorschläge gezielt für die Tafel frei, ohne Einzelbeiträge oder Namen zu zeigen.',
      'Zwei umsetzbare Ideen und ihre Voraussetzungen sind benannt. Halte fest, was die Klasse zuerst ausprobieren will.',
      'Zwei unterschiedliche Vorschläge gegenüberstellen statt alle vorlesen zu lassen. Bei Technikproblemen liest die Schreibperson nur das Mittelfeld vor.'),
  ].map((folie, i) => ({ ...folie, lernfunktion: i < 2 ? 'erarbeiten' : 'sichern' })),
};