// src/lib/folienCIStandard.js
var CI_STANDARDFOLIEN = {
  begruessung: {
    name: "Begr\xFC\xDFung",
    folientyp: "organisation",
    schueler: "Gro\xDFes \u201EGuten Morgen!\u201C, darunter Thema der Stunde und ein Foto zum Thema im Bildrahmen.",
    lehrer: "Gleiche Folie an der Tafel, zus\xE4tzlich Z\xE4hler \u201E18 von 24 angemeldet\u201C. Optional per Knopf \u201EWer fehlt noch?\u201C: Liste der Sch\xFCler, die noch nicht in der App sind."
  },
  start: {
    name: "Stundenstart",
    folientyp: "organisation",
    schueler: "Folgt direkt auf die Begr\xFC\xDFung. Oben klein Fach und Einheit, gro\xDF das Thema der Stunde. Von der Lehrkraft zuschaltbar: Stundenziel \u201EAm Ende der Stunde kannst du \u2026\u201C (gelbe Merksatz-Box) und ein kurzer Ablauf \u201EHeute: 1 \u2026 2 \u2026 3 \u2026\u201C als nummerierte Stichpunkte (h\xF6chstens vier). Kein ausf\xFChrlicher Einstieg, nur Orientierung.",
    lehrer: "Gleiche Folie an der Tafel. Zwei Schalter: \u201EStundenziel zeigen\u201C und \u201EAblauf zeigen\u201C."
  },
  ankuendigung: {
    name: "Phaseneinleitung",
    folientyp: "organisation",
    schueler: "K\xFCndigt an, was in der n\xE4chsten Unterrichtsphase inhaltlich passiert. Gro\xDFe \xDCberschrift, darunter ein freier Satz, der IMMER ein Signalwort f\xFCr den n\xE4chsten Schritt enth\xE4lt (\u201Ejetzt\u201C oder \u201Eals N\xE4chstes\u201C), z. B. \u201EWir wollen jetzt herausfinden, \u2026\u201C oder \u201EAls N\xE4chstes wollen wir untersuchen, \u2026\u201C \u2013 keine Aufgabenbox, kein Sozialform-Symbol, kein Timer. Optional ein Bildimpuls: immer fotorealistisch (nie Comic), im unteren rechten Bereich im Hintergrund, leicht blass, weich auslaufend und \xFCber dem Folienart-Kreis liegend.",
    lehrer: "Gleiche Folie an der Tafel. Die Lehrkraft legt vorher fest: \xDCberschrift, Fokus-Satz und ob es einen Bildimpuls gibt (mit Motiv)."
  },
  aufgabenerklaerung: {
    name: "Aufgabenerkl\xE4rung",
    folientyp: "aufgabe",
    schueler: "Tafel- und Augen-Symbol im Pastellkreis, Satz \u201EDeine Lehrkraft erkl\xE4rt dir gerade die Aufgabe. Bitte schau nach vorne.\u201C Kein Weiter.",
    lehrer: "Die Tafel zeigt gro\xDF die Aufgabe, die Lehrkraft erkl\xE4rt sie; die Sch\xFClerger\xE4te lenken den Blick nach vorne."
  },
  partner: {
    name: "Partner finden",
    folientyp: "organisation",
    schueler: "Satz \u201ESuch dir einen Partner.\u201C Eingabefeld \u201EMit wem arbeitest du?\u201C mit Namensvorschl\xE4gen aus der Klasse. Erst wenn beide sich gegenseitig eingetragen haben, erscheint gr\xFCn \u201EIhr seid Partner 7\u201C. Zusatzoptionen (von der Lehrkraft zuschaltbar): \u201EWir sind zu dritt\u201C und \u201EIch arbeite allein\u201C. Allein ist nur eine Anfrage, die Lehrkraft entscheidet.",
    lehrer: "TAFEL-STANDARD (fest): \xDCberschrift \u201EWer arbeitet mit wem?\u201C, darunter ein Raster aus 6 Spalten \xD7 3 Reihen f\xFCr bis zu 18 Kacheln (16 Paare plus Reserve). Jede Kachel: Partner-Symbol + gro\xDFe Paarnummer, darunter die Namen gut lesbar von hinten; Dreier in derselben Kachel. Allein-W\xFCnsche gelb mit \u201Eallein?\u201C. Sch\xFCler ohne Partner in einer grauen Zeile unten (\u201ENoch ohne Partner: \u2026\u201C). Die Lehrkraft kann einen Allein-Wunsch erlauben (\u2713) oder ablehnen (\xD7, Sch\xFCler muss sich einen Partner suchen), Dreier und Paare aufl\xF6sen und \xDCbrige per Ziehen zuordnen. Aufl\xF6sen ist auch w\xE4hrend der laufenden Partnerarbeit m\xF6glich (z. B. zu laut)."
  },
  partner_analog: {
    name: "Partner finden (analog)",
    folientyp: "organisation",
    schueler: "Kein Ger\xE4t n\xF6tig. Links ein Aquarellbild (ruhig, nicht comicartig) zur gew\xE4hlten Art, rechts Partner-Symbol, Name der Art und genau ein Satz. Vier Arten: freie Partnersuche, Sitznachbar, Losen, Lerntempo-Duett.",
    lehrer: "Gleiche Folie an der Tafel, keine Zuordnung und keine Partnernummer. Die Lehrkraft w\xE4hlt die Art vor der Stunde oder spontan in der Stunde."
  },
  partnerphase: {
    name: "Partnerarbeit l\xE4uft",
    folientyp: "aufgabe",
    schueler: "Normale Aufgabenfolie, oben rechts Partner-Symbol + Zahl, optional Timer daneben.",
    lehrer: "Raster aller Paare: je Kachel Zahl, Namen, Fortschrittsbalken, Status (arbeitet / fertig / meldet sich). Meldung = Hand-Symbol in Apricot."
  },
  gruppenphase: {
    name: "Gruppenarbeit l\xE4uft",
    folientyp: "aufgabe",
    schueler: "Normale Aufgabenfolie, oben rechts Gruppen-Symbol + Buchstabe in Gruppenfarbe, optional Timer daneben.",
    lehrer: "Je Gruppe eine gro\xDFe Kachel in ihrer Gruppenfarbe: Buchstabe, Mitglieder, Fortschritt, aktuelles Zwischenergebnis. Klick \xF6ffnet die Ergebnisse der Gruppe."
  },
  einzelphase: {
    name: "Einzelarbeit l\xE4uft",
    folientyp: "aufgabe",
    schueler: "Normale Aufgabenfolie, oben rechts Einzelarbeit-Symbol, optional Timer daneben.",
    lehrer: "Tafel zeigt NICHT die ganze Aufgabe, sondern eine ruhige Arbeitsfolie: gro\xDFes Einzelarbeit- und Stille-Symbol, Satz \u201EJeder arbeitet f\xFCr sich. Bitte leise.\u201C, die Aufgabe nur als kurzes Stichwort, gro\xDFer Timer und Klassenfortschritt (\u201E12 von 24 fertig\u201C, anonym). Optional: Hinweis \u201EFertig? \u2192 Zusatzaufgabe\u201C."
  },
  arbeitsphase_analog: {
    name: "Arbeitsphase l\xE4uft",
    folientyp: "aufgabe",
    schueler: "Kein Ger\xE4t: Die Sch\xFCler lesen die Aufgabe an der Tafel.",
    lehrer: "Kopfleiste: Sozialform-Symbol (Einzel/Partner/Gruppe umschaltbar), Lautst\xE4rke-Symbol, L\xE4rmampel, Aktionen (Alle herschauen, Zwischenstopp, +2 Min., Endspurt), kleiner Timer oben rechts. Der ganze \xFCbrige Platz zeigt gro\xDF die Aufgabe (oder den Hinweis auf die Buchseite)."
  },
  klassenmodus: {
    name: "\xDCbung an der Tafel",
    folientyp: "aufgabe",
    schueler: "Kein Ger\xE4t: Die Klasse l\xF6st das Aufgabenformat gemeinsam an der Tafel.",
    lehrer: "Rahmenfolie: Hier liegt gro\xDF die \xDCbung (Tafel-Fassung eines Aufgabenformats), die die Klasse gemeinsam l\xF6st. Ergebnisse werden nicht gespeichert, nur gemeinsam gesichert."
  },
  lueckentext: {
    name: "L\xFCckentext",
    folientyp: "aufgabe",
    schueler: "Tablet-Fassung: Text mit L\xFCcken, darunter der Wortspeicher; Wort antippen, dann L\xFCcke antippen.",
    lehrer: "Tafel-Fassung (f\xFCr \u201E\xDCbung an der Tafel\u201C): Text gro\xDF, Wort antippen, dann L\xFCcke antippen; L\xFCcke erneut antippen leert sie. Kn\xF6pfe: L\xF6sung pr\xFCfen (gr\xFCn/rot), Zufallssch\xFCler, Neu beginnen."
  },
  sammlung: {
    name: "Sammlung (Lehrkraft schreibt mit)",
    folientyp: "sicherung",
    schueler: "\xDCberschrift und Leitfrage der Sammlung, darunter eine offene Liste. Kein Merksatz-Kasten, weil noch nichts festgelegt ist: Es wird erst gesammelt, was aus der Arbeitsphase kommt.",
    lehrer: "Klassische Lehrersicherung: W\xE4hrend die Sch\xFCler vortragen bzw. sich melden, tippt die Lehrkraft live in das Textfeld; jeder Eintrag erscheint sofort als Punkt in der Liste (zweispaltig bei vielen Punkten). Optional liegt ein Erwartungshorizont als Spickzettel bereit."
  },
  kartenabfrage: {
    name: "Digitale Kartenabfrage",
    folientyp: "aufgabe",
    schueler: "INTERAKTIVE AUFGABENFOLIE (keine Rahmenfolie): Tafel und Tablets wirken direkt aufeinander. Schritt 1: Leitfrage oben, darunter eine digitale Karte, ein Gedanke pro Karte. Knopf \u201EN\xE4chste Karte\u201C: Die Karte erscheint sofort an der Tafel und bleibt beim Sch\xFCler sichtbar, eine neue leere Karte ist bereit, bis die H\xF6chstzahl erreicht ist (z. B. \u201E2 von 3 Karten\u201C).",
    lehrer: "Schritt 1: Die Tafel f\xFCllt sich live mit den Karten, anonym (nur Pastellfarben). Je Karte ein Augen-Symbol: nur die Lehrkraft blendet damit den Namen des Schreibers ein. Je Karte ein X: die Lehrkraft nimmt unpassende Karten von der Tafel. Z\xE4hler \u201E23 Karten eingegangen\u201C. Schritt 2: Knopf \u201EClustern\u201C: Die Lehrkraft legt Oberbegriffe an und ordnet die Karten per Antippen bzw. Ziehen zu; Karten ohne Gruppe bleiben sichtbar."
  },
  abstimmung: {
    name: "Abstimmung (nach der Sammlung)",
    folientyp: "sicherung",
    schueler: "Optional im Anschluss an eine Sammlung: Die gesammelten Punkte erscheinen als Karten. Drei Arten: Gewichten (drei Stimmen verteilen), Bewerten (je Punkt stimmt / teils / stimmt nicht), Ausw\xE4hlen (eine Stimme). Ordnen und Merksatz formulieren gehen nicht per Abstimmung.",
    lehrer: "Tafel zeigt anonyme Balken je Punkt, die Lehrkraft deckt auf. Je mehr Stimmen, desto h\xF6her steht der Punkt."
  },
  positionierung: {
    name: "Positionierung / Stimmungsbild",
    folientyp: "reflexion",
    schueler: "Oben klein die Aussage (z. B. eine These), darunter gro\xDFe Antwortkn\xF6pfe auf einer Skala: Zustimmung \xB7 Eher Zustimmung \xB7 Unentschieden \xB7 Eher Ablehnung \xB7 Ablehnung (auch 2 oder 3 Stufen m\xF6glich). Anonym, die eigene Wahl bleibt markiert. Das Ergebnis wird gespeichert. Variante \u201EVorher-Nachher\u201C: erneute Positionierung, danach sieht der Sch\xFCler seine erste und seine jetzige Position nebeneinander.",
    lehrer: "Tafel: Aussage oben, darunter anonyme Balken je Stufe, die Lehrkraft deckt auf (nicht sofort, damit niemand die Mehrheit abwartet). Variante \u201EVorher-Nachher\u201C: beide Ergebnisse als Balkenpaare nebeneinander (vorher blass, jetzt kr\xE4ftig). Kein Lehrerurteil auf der Folie."
  },
  sammlung_procontra: {
    name: "Sammlung Pro / Contra",
    folientyp: "sicherung",
    schueler: "Wie die Sammlung: eigene Notizen und Meldeknopf; die Sammlung selbst steht an der Tafel.",
    lehrer: "Lehrersicherung in Spalten: Leitfrage oben, darunter \u201ESpricht daf\xFCr\u201C und \u201ESpricht dagegen\u201C. Die Lehrkraft tippt live mit und ordnet jeden Eintrag einer Spalte zu. Unterform \u201Eabgestuft\u201C: vier Spalten (Spricht daf\xFCr \xB7 Eher daf\xFCr \xB7 Eher dagegen \xB7 Spricht dagegen). Eintr\xE4ge lassen sich nachtr\xE4glich verschieben."
  },
  einschub: {
    name: "Platzhalter: Unterricht",
    folientyp: "organisation",
    schueler: "Keine eigene Ansicht: Hier laufen die Folien des eigentlichen Unterrichts.",
    lehrer: "Platzhalter in Methoden, die den Unterricht einrahmen (z. B. Einstieg und R\xFCckbezug am Stundenende). Gestrichelter Rahmen \u201EHier l\xE4uft der Unterricht\u201C, darunter klein, worauf am Ende zur\xFCckgegriffen wird (z. B. \u201EDanach: zweite Positionierung\u201C). Der Unterrichtsassistent setzt hier die Unterrichtsfolien ein."
  },
  irritieren: {
    name: "Irritieren und neugierig machen",
    folientyp: "inhalt",
    symbol: "https://media.base44.com/images/public/69cb7e99726da2a1d81bee50/9d7ed35a8_generated_image.png",
    schueler: "Der Impuls allein: eine These, Frage oder ein Widerspruch gro\xDF in der Mitte, sonst nichts (kein Titel, keine Aufgabe, kein Symbol, kein Timer). Optional ein stimmungsvolles Foto, weich in den Hintergrund auslaufend.",
    lehrer: "Gleiche Folie an der Tafel, kommentarlos gezeigt. Dieselbe Folie kann sp\xE4ter unver\xE4ndert wiederkehren (R\xFCckbezug)."
  },
  impuls: {
    name: "Impuls setzen (Material/Quelle)",
    folientyp: "inhalt",
    symbol: "https://media.base44.com/images/public/69cb7e99726da2a1d81bee50/56a9503eb_generated_image.png",
    schueler: "Inhaltsfolie: Das Tablet zeigt \u201ELehrkraft erkl\xE4rt \u2013 zuh\xF6ren\u201C.",
    lehrer: "Oben klein \u201EWir schauen uns jetzt genauer an:\u201C, gro\xDF der Gegenstand (Titel, Fundstelle oder Objekt), darunter in einer Box mit Lupe der Untersuchungsimpuls. Optional rechts ein Bild des Materials im wei\xDFen Fotorahmen."
  },
  lernort: {
    name: "Lernort frei w\xE4hlen",
    folientyp: "organisation",
    schueler: "Erscheint nur, wenn die Lehrkraft \u201ELernort frei\u201C eingeschaltet hat (bei Einzel-, Partner- und Gruppenarbeit). Satz \u201EDu darfst dir einen Lernort suchen. Wo arbeitest du?\u201C und gro\xDFe Antippkarten: Klassenraum, Gruppenraum, Flur vorne, Flur hinten, Mensa, Kabine, Hof, Sonstiges (kurze Eingabe). Bei Partner/Gruppe gen\xFCgt eine Angabe f\xFCr alle. \xC4ndern jederzeit \xFCber das Orts-Symbol oben rechts.",
    lehrer: "Liste nach Orten gruppiert mit Namen bzw. Partner-/Gruppenkennung, darunter grau \u201ENoch keine Angabe\u201C. Schalter \u201ELernort frei\u201C an/aus; aus = alle bitte zur\xFCck in den Klassenraum."
  },
  reflexion: {
    name: "Reflexion (Stunde / Phase)",
    folientyp: "reflexion",
    schueler: "Teil 1 Pflicht: kurze Aussagen, je mit drei Antippfeldern \u201Estimmt\u201C / \u201Eteils\u201C / \u201Estimmt nicht\u201C: Ich habe das Thema verstanden \xB7 Ich habe alles geschafft \xB7 Ich habe mich wohlgef\xFChlt und konnte gut arbeiten \xB7 Das Thema war schwierig \xB7 Wir sollten das noch vertiefen. F\xFCr eine einzelne Phase reichen 2\u20133 Aussagen. Optional ein Satz \u201EDas nehme ich heute mit: \u2026\u201C. Teil 2 freiwillig und anonym, nur wenn die Lehrkraft es freischaltet: R\xFCckmeldung an die Lehrkraft (Sie haben verst\xE4ndlich erkl\xE4rt \xB7 Der Unterricht war spannend \xB7 Der Einstieg hat mir geholfen) plus eine eigene Frage der Lehrkraft, z. B. \u201EIch habe heute etwas Neues ausprobiert. Wie fandet ihr das?\u201C. Knopf \u201E\xDCberspringen\u201C immer sichtbar.",
    lehrer: "Tafel: nur anonyme Balken je Aussage in der Ergebnisreihe (Teil 9), Aufdecken durch die Lehrkraft. Zus\xE4tzlich Namensliste \u201EBraucht Unterst\xFCtzung\u201C (Verstanden = stimmt nicht oder Wohlgef\xFChlt = stimmt nicht). Die R\xFCckmeldung an die Lehrkraft ist immer anonym und erscheint nie an der Tafel. Aussagen und eigene Frage werden vor der Stunde in der Folie vorbereitet."
  }
};

// src/lib/standardFolienRegeln.js
var CI_REGELN = {
  begruessung: {
    gestaltung: ["Gro\xDFer Gru\xDF, darunter Thema und Foto im Bildrahmen", "Anmeldez\xE4hler, optional \u201EWer fehlt noch?\u201C"],
    inhalt: ["Nur Gru\xDF und Thema der Stunde, keine Aufgabe", "Foto passt zum Thema, fotorealistisch"],
    titel: ["Guten Morgen!", "Sch\xF6n, dass ihr da seid!"],
    klaeren: ["Thema der Stunde", "Motiv des Fotos"]
  },
  start: {
    gestaltung: ["Oben klein Fach und Einheit, gro\xDF das Thema", "Zuschaltbar: Stundenziel (gelbe Box) und Ablauf (max. 4 Punkte)"],
    inhalt: ["Stundenziel als \u201EAm Ende der Stunde kannst du \u2026\u201C", "Ablauf in Sch\xFClersprache, ohne Phasenbegriffe"],
    titel: ["Darum geht es heute", "Heute schaffen wir \u2026"],
    klaeren: ["Wird das Stundenziel gezeigt?", "Wird der Ablauf gezeigt, mit welchen Punkten?"]
  },
  ankuendigung: {
    gestaltung: ["Gro\xDFe \xDCberschrift und ein Satz", "Keine Aufgabenbox, kein Sozialform-Symbol, kein Timer", "Motivbild (fotorealistisch), wenn die Lehrkraft es w\xFCnscht"],
    inhalt: ["\xDCberschrift ist eine aktivierende Ansprache an die Sch\xFCler, nie der Methodenname", "Satz mit Signalwort \u201Ejetzt\u201C oder \u201Eals N\xE4chstes\u201C, sagt, was inhaltlich passiert (z. B. \u201EWir sammeln jetzt unsere Eindr\xFCcke\u201C)", "Verlangt die Methode einen Impuls, steht der Impuls selbst da"],
    titel: ["Wir sammeln jetzt unsere Eindr\xFCcke", "Was meinst du dazu?"],
    klaeren: ["Gibt es ein Motivbild, und wenn ja, was ist darauf zu sehen?"]
  },
  aufgabenerklaerung: {
    gestaltung: ["Tafel: die Aufgabe gro\xDF, sonst nichts", "Tablet: Tafel- und Augen-Symbol, ein fester Satz, kein Weiter"],
    inhalt: ["Aufgabe genau so, wie sie danach bearbeitet wird", "Satz auf dem Tablet ist fest"],
    titel: ["Das ist eure Aufgabe", "Schaut mal her"],
    klaeren: ["Welche Aufgabe wird erkl\xE4rt?"]
  },
  partner: {
    gestaltung: ["Tablet: Satz, Eingabefeld mit Namensvorschl\xE4gen, gr\xFCne Best\xE4tigung", "Tafel: festes Raster \u201EWer arbeitet mit wem?\u201C (6 \xD7 3 Kacheln)"],
    inhalt: ["Kein eigener Text, die Folie ist vollst\xE4ndig festgelegt"],
    titel: ["Such dir einen Partner."],
    klaeren: ["Sind Dreier erlaubt?", "Ist \u201EIch arbeite allein\u201C zuschaltbar?"]
  },
  partner_analog: {
    gestaltung: ["Links Aquarellbild zur Art, rechts Symbol, Name der Art und ein Satz", "Kein Ger\xE4t, keine Partnernummer"],
    inhalt: ["Genau ein fester Satz je Art"],
    titel: ["Such dir jemanden"],
    klaeren: ["Art der Partnersuche: frei, Sitznachbar, Losen oder Lerntempo-Duett"]
  },
  partnerphase: {
    gestaltung: ["Funktionstafel (digital): gro\xDF nur Sozialform, Lautst\xE4rke und der feste Satz, keine Aufgabe", "Men\xFC oben links: Anzeigen an/aus (Timer, Fortschritt je Paar, Hilfe-Warteschlange, L\xE4rmampel, Sterne, Experten, Klassenziel, Stimmung)", "Oben rechts Aktionen: Alle herschauen, Zwischenstopp, +2 Min., Endspurt, Tipp, Zufallsauswahl", "Tablet: die Aufgabe, Partner-Symbol und Zahl oben rechts"],
    inhalt: ["Aufgabe als konkrete Leitfragen (nur auf dem Tablet)", "Fester Satz \u201EIhr arbeitet zu zweit.\u201C + Satz der Lautst\xE4rke"],
    titel: ["Tauscht euch aus", "Was denkt ihr zu zweit?"],
    klaeren: ["Aufgabe der Partnerarbeit", "Hat die Aufgabe mehrere Schritte (Fortschrittsbalken) oder nur einen (nur fertig)?", "Gibt es eine Zusatzaufgabe f\xFCr schnelle Paare?", "Lautst\xE4rke zu Beginn: Fl\xFCsterstimme oder \u201EAchtet auf eure Lautst\xE4rke\u201C (live umschaltbar, L\xE4rmampel live zuschaltbar)"]
  },
  gruppenphase: {
    gestaltung: ["Funktionstafel (digital): gro\xDF nur Sozialform, Lautst\xE4rke und der feste Satz, keine Aufgabe", "Men\xFC oben links: Anzeigen an/aus (Timer, Fortschritt je Gruppe in Gruppenfarbe, Hilfe-Warteschlange, L\xE4rmampel, Sterne, Experten, Klassenziel, Stimmung)", "Oben rechts Aktionen: Alle herschauen, Zwischenstopp, +2 Min., Endspurt, Tipp, Zufallsauswahl", "Tablet: die Aufgabe, Gruppen-Symbol und Buchstabe in Gruppenfarbe"],
    inhalt: ["Aufgabe als konkrete Leitfragen (nur auf dem Tablet)", "Rollen nur, wenn die Methode sie vorsieht"],
    titel: ["Legt los als Team", "Was findet ihr heraus?"],
    klaeren: ["Aufgabe der Gruppe", "Gruppengr\xF6\xDFe und Einteilung", "Hat die Aufgabe mehrere Schritte (Fortschrittsbalken) oder nur einen (nur fertig)?", "Gibt es eine Zusatzaufgabe f\xFCr schnelle Gruppen?", "Lautst\xE4rke zu Beginn: Fl\xFCsterstimme oder \u201EAchtet auf eure Lautst\xE4rke\u201C (live umschaltbar, L\xE4rmampel live zuschaltbar)"]
  },
  einzelphase: {
    gestaltung: ["Funktionstafel (digital): gro\xDF nur Sozialform, Lautst\xE4rke und der feste Satz, keine Aufgabe", "Men\xFC oben links: Anzeigen an/aus (Timer, anonymer Fortschritt, Hilfe-Warteschlange, L\xE4rmampel, Stimmung)", "Oben rechts Aktionen: Alle herschauen, Zwischenstopp, +2 Min., Endspurt, Tipp", "Tablet: die Aufgabe"],
    inhalt: ["Aufgabe nur auf dem Tablet", "Fester Satz \u201EJeder arbeitet f\xFCr sich.\u201C + Satz der Lautst\xE4rke"],
    titel: ["Jetzt bist du dran", "Mach dir mal Gedanken \u2026"],
    klaeren: ["Aufgabe der Einzelarbeit", "Gibt es eine Zusatzaufgabe f\xFCr Schnelle?", "Lautst\xE4rke zu Beginn: totale Stille oder Fl\xFCsterstimme (live umschaltbar, L\xE4rmampel live zuschaltbar)"]
  },
  arbeitsphase_analog: {
    gestaltung: ["Eine Folie f\xFCr Einzel-, Partner- und Gruppenarbeit; nur das Sozialform-Symbol wechselt", "Kopfleiste: Sozialform, Lautst\xE4rke-Symbol, L\xE4rmampel, Alle herschauen, Zwischenstopp, +2 Min., Endspurt, kleiner Timer oben rechts", "Der \xFCbrige Platz geh\xF6rt ganz der Aufgabe", "Kein Fortschritt, keine Warteschlange, keine Stimmung, kein Tipp-Freischalten (brauchen Ger\xE4te)"],
    inhalt: ["Aufgabenstellung gro\xDF und gut lesbar an der Tafel", "Oder ein Hinweis, wo die Aufgabe steht (z. B. \u201EBuch S. 42, Nr. 3\u201C)"],
    titel: ["Jetzt bist du dran", "Legt los"],
    klaeren: ["Aufgabenstellung bzw. Fundstelle", "Sozialform", "Lautst\xE4rke zu Beginn"]
  },
  klassenmodus: {
    gestaltung: ["Rahmenfolie: die Leerstelle wird mit der Tafel-Fassung eines Aufgabenformats gef\xFCllt", "Kein Sch\xFClerger\xE4t"],
    inhalt: ["Nur Formate, die an der Tafel gemeinsam l\xF6sbar sind (Merkmal klasse_tafel)"],
    titel: ["Wir l\xF6sen das gemeinsam", "Wer wei\xDF es?"],
    klaeren: ["Welches Aufgabenformat und welcher Inhalt?", "Kommt danach eine Tablet-Phase mit demselben Format?"]
  },
  lueckentext: {
    gestaltung: ["Tablet: Text mit L\xFCcken, Wortspeicher darunter", "Tafel: Text gro\xDF, gro\xDFe Antippfl\xE4chen, unten L\xF6sung pr\xFCfen, Zufallssch\xFCler, Neu beginnen", "Tafel nie scrollbar: erst werden Text und Elemente verkleinert, bis alles auf einen Blick passt", "Erst unter der Mindestschrift (ca. Schriftgr\xF6\xDFe 14 am Active Board) scrollt das einzelne Element in seiner Box, nie die ganze Tafel", "Kopfleiste: Formatname klein oben links, Plenum-Symbol oben rechts; Kn\xF6pfe klein"],
    inhalt: ["H\xF6chstens 4-6 L\xFCcken", "Wortspeicher mit einem Ablenker"],
    titel: ["F\xFClle die L\xFCcken", "Wir f\xFCllen die L\xFCcken gemeinsam"],
    klaeren: ["Text und L\xFCcken", "Mit oder ohne Wortspeicher?"]
  },
  sammlung: {
    gestaltung: ["Tafel: Leitfrage und offene Liste, die Lehrkraft schreibt live mit", "Tablet: eigene Notizen des Sch\xFClers, Meldeknopf", "Kein Merksatz"],
    inhalt: ["Leitfrage als direkte Frage an die Klasse"],
    titel: ["Was habt ihr herausgefunden?", "Was denkt ihr?"],
    klaeren: ["Leitfrage der Sammlung", "Gibt es einen Erwartungshorizont als Spickzettel?"]
  },
  kartenabfrage: {
    gestaltung: ["Interaktive Aufgabenfolie in zwei Schritten: Karten schreiben, dann Clustern", "Tablet: Leitfrage, eine Karte zum Beschreiben, Knopf \u201EN\xE4chste Karte\u201C, eigene Karten bleiben sichtbar, Z\xE4hler \u201Ex von y Karten\u201C", "Tablet: liniertes K\xE4rtchen (Layout-Vorlage Moderationskarte), eigene Karten daneben", "Tafel beim Sammeln: nur ein verdeckter Kartenstapel mit Z\xE4hler \u201Ex Karten im Stapel\u201C, keine Inhalte", "Tafel beim Clustern: Stapel oben links, Umschalter klein oben rechts; Klick deckt die oberste Karte auf, sie wird frei auf der Tafel verschoben", "Karte auf das Verbinden-Symbol einer anderen Karte ziehen = Kartengruppe, die einen Oberbegriff bekommt; Augen-Symbol zeigt den Namen, X l\xF6scht", "Karten in Pastellfarben"],
    inhalt: ["Leitfrage als direkte Frage an die Klasse", "Ein Gedanke pro Karte, kurz (h\xF6chstens 60 Zeichen)"],
    titel: ["Was f\xE4llt dir dazu ein?", "Worum k\xF6nnte es gehen?"],
    klaeren: ["Leitfrage der Kartenabfrage", "Wie viele Karten darf jeder h\xF6chstens schreiben?", "Wie lange ist die Schreibzeit?"]
  },
  abstimmung: {
    gestaltung: ["Tablet: Karten bzw. gro\xDFe Antwortkn\xF6pfe", "Tafel: anonyme Balken, die Lehrkraft deckt auf"],
    inhalt: ["Satz passt zur Art: bei Positionen \u201EWie stehst du dazu? W\xE4hle deine Antwort.\u201C", "Nichts verraten, was sp\xE4ter kommt (nicht \u201EErste Abstimmung\u201C)", "Zugang, Code oder Tool sind nie Thema, das l\xE4uft \xFCber die App"],
    titel: ["Wie stehst du dazu?", "Und, wie stimmst du ab?"],
    klaeren: ["Art: gewichten, bewerten oder ausw\xE4hlen", "Abstufung der Abstimmung: 2, 3 oder 5 Stufen"]
  },
  positionierung: {
    gestaltung: ["Tablet: Aussage oben, gro\xDFe Skalenkn\xF6pfe", "Tafel: anonyme Balken je Stufe, Aufdecken durch die Lehrkraft", "Variante Vorher-Nachher: Balkenpaare nebeneinander"],
    inhalt: ["Die Aussage steht im genauen Wortlaut da", "Kein Lehrerurteil, keine Wertung des Ergebnisses"],
    titel: ["Wie stehst du dazu?", "Und jetzt?"],
    klaeren: ["Aussage", "Stufen: 2, 3 oder 5", "Erste Positionierung oder Vorher-Nachher?"]
  },
  sammlung_procontra: {
    gestaltung: ["Tafel: Leitfrage, darunter Spalten, die Lehrkraft schreibt live mit", "Unterform: zwei Spalten oder vier abgestufte Spalten"],
    inhalt: ["Leitfrage als direkte Frage an die Klasse", "Eintr\xE4ge kurz, nicht werten"],
    titel: ["Was spricht daf\xFCr, was dagegen?"],
    klaeren: ["Leitfrage", "Zwei oder vier Spalten?"]
  },
  einschub: {
    gestaltung: ["Gestrichelter Rahmen \u201EHier l\xE4uft der Unterricht\u201C", "Darunter klein der sp\xE4tere R\xFCckbezug"],
    inhalt: ["Kein Inhalt, nur Platzhalter"],
    titel: ["Hier l\xE4uft der Unterricht"],
    klaeren: ["Worauf wird am Ende zur\xFCckgegriffen?"]
  },
  irritieren: {
    gestaltung: ["Nur der Impuls, gro\xDF und zentriert", "Optional verblassendes Foto (Streifen unten oder Ecke rechts unten)"],
    inhalt: ["Ein Satz: These, Frage oder Widerspruch, h\xF6chstens 15 W\xF6rter"],
    titel: ["Kein Titel"],
    klaeren: ["Wortlaut des Impulses", "Gibt es ein Foto, mit welchem Motiv?"]
  },
  impuls: {
    gestaltung: ["Oben klein der Einleitungssatz \u201EWir schauen uns jetzt etwas genauer an:\u201C", "Gro\xDF der Gegenstand (z. B. \u201EBuch S. 45, Quelle M2\u201C oder \u201EHard Land\u201C von Benedict Wells)", "Darunter in einer Box mit Lupe der Untersuchungsimpuls", "Optional Bild des Materials; bei Realia gen\xFCgt der Name"],
    inhalt: ["Gegenstand genau benennen (Titel, Fundstelle oder Objekt)", "Untersuchungsimpuls als 2-4 konkrete Handlungen in Du-Form (anschauen, in die Hand nehmen, durchbl\xE4ttern, auf sich wirken lassen)", "Noch keine Arbeitsaufgabe, nur erste Begegnung"],
    titel: ["Wir schauen uns jetzt etwas genauer an:", "Darum geht es jetzt:"],
    klaeren: ["Welcher Gegenstand (Text, Bild, Buch, Objekt, Experiment)?", "Fundstelle bzw. Titel", "Wie sollen die Sch\xFCler ihm zuerst begegnen?", "Soll ein Bild des Materials gezeigt werden?"]
  },
  lernort: {
    gestaltung: ["Tablet: ein Satz und gro\xDFe Antippkarten der Orte", "Liste nach Orten"],
    inhalt: ["Fester Satz, nur die Orte der Schule sind austauschbar"],
    titel: ["Wo arbeitest du?"],
    klaeren: ["Ist der Lernort frei?", "Welche Orte stehen zur Auswahl?"]
  },
  reflexion: {
    gestaltung: ["Tablet: Aussagen mit \u201Estimmt / teils / stimmt nicht\u201C", "Tafel: nur anonyme Balken"],
    inhalt: ["Kurze Aussagen in Ich-Form", "F\xFCr eine Phase reichen 2-3 Aussagen"],
    titel: ["Wie lief es f\xFCr dich?", "Was nimmst du mit?"],
    klaeren: ["Reflexion der Stunde oder einer Phase?", "Welche Aussagen, gibt es eine eigene Frage?"]
  }
};

// src/lib/standardFolienBibliothek.js
var VORLAGEN_FOLIEN = [
  {
    key: "notizen",
    name: "Eigene Notizen machen",
    folientyp: "aufgabe",
    schueler: "Aufgabe oben, darunter ein gro\xDFes Notizfeld.",
    lehrer: "Standard-Aufgabenerkl\xE4rung dieser Arbeitsform (bei analoger Arbeit oder bewusst gew\xE4hlt). Per Knopf jederzeit umschaltbar zur interaktiven Tafel und zur\xFCck.",
    tablet_format: true,
    gestaltung: ["Reines Tablet-Format: Aufgabe oben, darunter gro\xDFes Notizfeld", "Tafel: Standard-Aufgabenerkl\xE4rung der Arbeitsform, per Knopf umschaltbar zur interaktiven Tafel und zur\xFCck"],
    inhalt: ["Aufgabe als 1-2 konkrete Leitfragen zum Thema", "Arbeitsweise kurz: \u201EArbeite allein und leise.\u201C"],
    titel: ["Mach dir Notizen", "Was f\xE4llt dir dazu ein?"],
    klaeren: ["Was genau notiert werden soll"],
    folie: { vorlage: "phase", folientyp: "aufgabe", titel: "Mach dir Notizen", sozialform: "EA", leise: true, minuten: 3, methodisch: "Arbeite allein und leise.", schritt: 1, schritte: 3, inhalt: "Was spricht f\xFCr deine Meinung? Was spricht dagegen?" }
  },
  {
    key: "satzanfaenge",
    name: "Satzanf\xE4nge erg\xE4nzen",
    folientyp: "aufgabe",
    schueler: "Satzanfang antippen, er erscheint im Textfeld, der Sch\xFCler schreibt den Satz zu Ende.",
    lehrer: "Standard-Aufgabenerkl\xE4rung dieser Arbeitsform (bei analoger Arbeit oder bewusst gew\xE4hlt). Per Knopf jederzeit umschaltbar zur interaktiven Tafel und zur\xFCck.",
    tablet_format: true,
    gestaltung: ["Reines Tablet-Format: Satzanf\xE4nge (h\xF6chstens vier) antippen, Satz im Textfeld zu Ende schreiben", "Tafel: Standard-Aufgabenerkl\xE4rung der Arbeitsform, per Knopf umschaltbar zur interaktiven Tafel und zur\xFCck"],
    inhalt: ["Aufgabe sagt, wie viele Satzanf\xE4nge gew\xE4hlt werden", "Satzanf\xE4nge passen genau zur Aufgabe und enden mit \u201E\u2026\u201C"],
    titel: ["Schreib deine Gedanken auf", "Vervollst\xE4ndige \u2026"],
    klaeren: ["Welche Satzanf\xE4nge (2-4)", "Wie viele die Sch\xFCler erg\xE4nzen"],
    folie: { vorlage: "satzanfaenge", folientyp: "aufgabe", titel: "Schreib deine Gedanken auf", sozialform: "EA", leise: true, minuten: 4, schritt: 1, schritte: 3, inhalt: "W\xE4hle zwei Satzanf\xE4nge und erg\xE4nze sie.", satzimpulse: ["Ich finde, dass \u2026", "Ein Grund daf\xFCr ist \u2026", "Dagegen spricht \u2026"] }
  }
];
var VORNE = ["einzelphase", "partnerphase", "gruppenphase", "arbeitsphase_analog"];
var rang = (k) => VORNE.includes(k) ? VORNE.indexOf(k) : VORNE.length;
var CI_FOLIEN = Object.entries(CI_STANDARDFOLIEN).sort(([a], [b2]) => rang(a) - rang(b2)).map(([key, v]) => ({ key, ...v, ...CI_REGELN[key], ci: true }));
var STANDARD_FOLIEN = [...CI_FOLIEN, ...VORLAGEN_FOLIEN];

// src/lib/freieMethode.js
var FREIE_METHODE = "Freie Methode";
var istFreieMethode = (p) => !p.methode?.trim() || p.methode === FREIE_METHODE;

// src/lib/folienVorlagen.js
var FOLIEN_VORLAGEN = {
  uebersicht: { name: "Methoden\xFCbersicht", folientyp: "methode", felder: "titel (max. 40 Zeichen), untertitel (max. 60), phasen: 2-4 Eintr\xE4ge je { name (max. 14), sozialform EA|PA|GA|PL, satz (max. 70) }" },
  phase: { name: "Aufgabenfolie einer Phase", folientyp: "aufgabe", felder: "titel = Phasenname (max. 30), sozialform, methodisch (max. 110: feststehende Arbeitsanweisung der Methode, z. B. \u201EDenke allein und leise nach \u2026\u201C), inhalt (max. 140: konkrete inhaltliche Aufgabe zum Thema), leise (true = Stille-Zeichen oben rechts), minuten" },
  impuls: { name: "Impulsfolie", folientyp: "methode", felder: "Tafel zeigt NUR den Impuls (bild), ohne \xDCberschrift und Hinweisbox. Tablet: methodisch + inhalt (Aufgabe) und Notizfeld. Felder: bild, methodisch (max. 110), inhalt (max. 140), sozialform, leise, minuten" },
  aufgabe: { name: "Aufgaben-Platzhalter", folientyp: "aufgabe", felder: "titel (max. 30), sozialform, minuten. Der Aufgabentext wird sp\xE4ter von der Lehrkraft eingesetzt." },
  fokus: { name: "Fokusfolie (Einstieg)", folientyp: "inhalt", felder: "titel (max. 40), titel (animierende Ansprache, nie Methodenname oder \u201EEinstieg\u201C, z. B. \u201EWas meinst du dazu?\u201C), satz (max. 110: der eigentliche Impuls, z. B. die These selbst; nur wenn die Methode keinen Impuls verlangt, ein Satz mit \u201Ejetzt\u201C / \u201Eals N\xE4chstes\u201C), optional bild = fotorealistisches Impulsbild unten rechts im Hintergrund, nie Comic" },
  uebergang: { name: "Methodenfolie (Phase ank\xFCndigen)", folientyp: "methode", felder: "titel (max. 30, z. B. \u201EJetzt: Pair\u201C), sozialform der N\xC4CHSTEN Phase, satz (max. 80, genau ein Satz: was gleich passiert und wie gearbeitet wird)" },
  partnersuche: { name: "Partner finden (Standard)", folientyp: "organisation", felder: "partnersuche = frei | nachbar | los | duett (Lerntempo-Duett); Bild und Satz sind fest" },
  sammlung: { name: "Sammlung (Lehrkraft schreibt mit)", folientyp: "reflexion", felder: "titel (max. 30), frage (max. 80, Leitfrage der Sammlung). Die Liste bleibt leer und wird im Unterricht live von der Lehrkraft gef\xFCllt." },
  abstimmung: { name: "Abstimmung (optional nach Sammlung)", folientyp: "reflexion", felder: "titel (max. 30), abstimmung = gewichten | bewerten | auswaehlen; punkte = die gesammelten Eintr\xE4ge (werden im Unterricht automatisch \xFCbernommen). Nicht zum Ordnen oder Merksatz-Formulieren." },
  sicherung: { name: "Sicherung", folientyp: "sicherung", felder: "titel (max. 30), punkte: 2-4 Stichpunkte (je max. 60)" },
  satzanfaenge: { name: "Satzanf\xE4nge erg\xE4nzen", folientyp: "aufgabe", felder: "titel (animierende Ansprache, max. 30), sozialform, minuten, inhalt (max. 80, z. B. \u201EW\xE4hle zwei Satzanf\xE4nge und erg\xE4nze sie.\u201C), satzimpulse: 2-4 Satzanf\xE4nge. Tafel zeigt die Satzanf\xE4nge, auf dem Tablet tippt der Sch\xFCler einen an und schreibt den Satz zu Ende." },
  einschub: { name: "Einschub: Folien aus dem Unterricht", folientyp: "organisation", felder: "titel (max. 40, z. B. \u201EErarbeitung im Unterricht\u201C), satz (max. 110: was hier eingef\xFCgt wird, z. B. Lehrerimpuls, Erarbeitung, \xDCbung). Platzhalter f\xFCr mehrere Unterrichtsfolien, die sp\xE4ter der Unterrichtsassistent einsetzt." },
  entwurf: { name: "Bauauftrag (noch keine Standardfolie)", folientyp: "methode", felder: "titel (max. 40), beschreibung = die VOLLST\xC4NDIGE Beschreibung der Folie aus der Anweisung f\xFCr den Grafikassistenten (Aufbau, Elemente, Texte, Tafel und Tablet), nicht k\xFCrzen. Die Folie wird erst sp\xE4ter auf direkten Auftrag gebaut." },
  standard: { name: "Standardfolie", folientyp: "organisation", felder: `standard = einer von ${Object.keys(CI_STANDARDFOLIEN).join(", ")}` }
};
var t = { type: "string" };
var folieSchema = { type: "object", properties: {
  titel: t,
  phase: t,
  kanal: { type: "string", enum: ["analog", "digital"] },
  freigabe: t,
  minuten: { type: "number" },
  vorlage: { type: "string", enum: Object.keys(FOLIEN_VORLAGEN) },
  standard: t,
  untertitel: t,
  sozialform: { type: "string", enum: ["EA", "PA", "GA", "PL"] },
  auftrag: t,
  hinweis: t,
  satz: t,
  frage: t,
  methodisch: t,
  inhalt: t,
  leise: { type: "boolean" },
  fluestern: { type: "boolean" },
  liegt: { type: "array", items: t },
  entscheidungen: { type: "array", items: t },
  partnersuche: { type: "string", enum: ["frei", "nachbar", "los", "duett"] },
  abstimmung: { type: "string", enum: ["gewichten", "bewerten", "auswaehlen"] },
  phasen: { type: "array", items: { type: "object", properties: { name: t, sozialform: t, satz: t } } },
  punkte: { type: "array", items: t },
  satzimpulse: { type: "array", items: t },
  erklaerung: t,
  abfrage: t,
  beschreibung: t
} };

// src/lib/bausteinKatalog.js
var KATEGORIEN = {
  einsteigen: { label: "Einsteigen", wer: "Lehrkraft und Klasse", hinweis: "Wie fange ich an? Ritual, informieren, ankn\xFCpfen, Neugier wecken" },
  zeigen: { label: "Zeigen und erkl\xE4ren", wer: "Lehrkraft", hinweis: "Inhalt, den die Lehrkraft mitbringt" },
  organisieren: { label: "Stunde organisieren", wer: "Lehrkraft", hinweis: "Ablauf, Partner, Gruppen, Raum, Runden" },
  gespraech: { label: "Gespr\xE4che f\xFChren", wer: "Klasse", hinweis: "Besprechen, sammeln, abw\xE4gen" },
  arbeiten: { label: "Arbeiten und \xFCben", wer: "Sch\xFCler", hinweis: "Eine Aufgabe bearbeiten, allein, gemeinsam oder im Team" },
  vorstellen: { label: "Ergebnisse vorstellen", wer: "Sch\xFCler", hinweis: "Zeigen, was in der Stunde entstanden ist" },
  live: { label: "Live-Plenum", wer: "alle gleichzeitig", hinweis: "Antworten und Meinungen einsammeln" },
  spielen: { label: "Spielen", wer: "Klasse", hinweis: "Quiz, Teamspiel, Ratespiel, Rollenspiel, Bewegung" },
  beenden: { label: "Stunde beenden", wer: "Lehrkraft und Klasse", hinweis: "Reflexion, Exit-Ticket, Hausaufgabe, Ausblick" },
  frei: { label: "Freie Karte", wer: "offen", hinweis: "F\xFCr alles, was nirgends passt" }
};
var ALT_TYP = { leer: "frei", zeigen: "zeigen", regie: "organisieren", gespraech: "gespraech", bearbeiten: "arbeiten", praesentieren: "vorstellen", plenum: "live" };
var u = (kategorie, schluessel, name, passt, braucht, erzeugt, geraete, dauer, minuten, folien = [], neu = false) => ({ kategorie, schluessel, name, passt, braucht, erzeugt, geraete, dauer, minuten, folien, neu });
var UNTERKATEGORIEN = [
  u("einsteigen", "ritual", "Ritual", "die Klasse ankommen soll; jede Stunde gleich", "Art des Rituals (Begr\xFC\xDFung, Satz/Zahl/Bild des Tages, Stimmungsbarometer, Kopfrechnen)", "Tafel: Ritualfolie", "optional", "3\u20135 Min.", 4, ["ci:begruessung"]),
  u("einsteigen", "informieren", "Informierender Einstieg", "Thema und Ziel klar sein sollen", "Thema, Stundenziel; Ablauf kommt aus der Planung", "Tafel: Thema, Ziel, Ablauf auf einen Blick", "nein", "2\u20133 Min.", 3, ["ci:start"]),
  u("einsteigen", "anknuepfen", "Ankn\xFCpfen", "an die letzte Stunde oder die Hausaufgabe angeschlossen wird", "was letzte Stunde dran war; ggf. Hausaufgabe", "Tafel: Leitfrage oder Kurzquiz; Lehrkraft: L\xF6sungen", "optional", "5\u201310 Min.", 7, ["vorlage:fokus"]),
  u("einsteigen", "neugier", "Neugier wecken", "ein neues Thema beginnt", "Impuls: Bild, Gegenstand, These, Sch\xE4tzfrage oder Kopfstandfrage", "Tafel: Impuls, danach Gespr\xE4chsfolie mit Mitschrift", "optional", "5\u201310 Min.", 7, ["ci:impuls"]),
  u("zeigen", "foliensatz", "Foliensatz", "ein Inhalt erkl\xE4rt wird", "Thema, Kernaussagen oder hochgeladenes Material", "Tafel: Folien; Ger\xE4t: auf Wunsch zum Mitlesen", "optional", "5\u201315 Min.", 10),
  u("zeigen", "impuls", "Impuls", "ein Bild, eine Quelle oder eine Frage zum Nachdenken anregen soll", "das Bild, die Quelle oder die Frage", "Tafel: Impuls gro\xDF", "nein", "2\u20135 Min.", 3, ["ci:impuls"]),
  u("zeigen", "film", "Film/Video", "ein Ausschnitt mehr zeigt als Worte", "Datei oder Link, Start- und Endmarke", "Tafel: Film; Ger\xE4t: Beobachtungsauftrag auf Wunsch", "optional", "nach L\xE4nge", 5),
  u("zeigen", "audio", "Audio/H\xF6rtext", "geh\xF6rt statt gelesen wird", "Datei", "Tafel: Player f\xFCr alle oder Ger\xE4t: einzeln mit Kopfh\xF6rern", "optional", "nach L\xE4nge", 5, [], true),
  u("zeigen", "dokumentenkamera", "Dokumentenkamera", "live gezeigt wird: Rechnung, Skizze, Buchseite", "nichts, die Kamera startet aus der Karte", "Tafel: Kamerabild, einfrierbar als Foto", "nein", "frei", 5, [], true),
  u("zeigen", "gegenstand", "Gegenstand", "ein Objekt im Mittelpunkt steht", "Name und Beobachtungsfragen", "Tafel: Foto oder Kamerabild und Fragen", "nein", "5 Min.", 5, [], true),
  u("zeigen", "anschauung", "Interaktive Anschauung", "sich etwas bewegt oder ver\xE4ndern l\xE4sst (Simulation, Modell)", "Beschreibung des Ph\xE4nomens", "Tafel: interaktive Seite; Ger\xE4t: auf Wunsch zum Selberprobieren", "optional", "5\u201310 Min.", 7),
  u("zeigen", "merksatz", "Merksatz/Sicherung", "das Wichtigste festgehalten wird", "Kernaussage oder Tafelbild", "Tafel: Merksatz; Ger\xE4t: zum \xDCbernehmen ins Heft", "nein", "3\u20135 Min.", 4, ["vorlage:sicherung"]),
  u("organisieren", "phase", "Phase ank\xFCndigen", "ein neuer Abschnitt beginnt", "Titel der Phase", "Tafel: \xDCbergangsfolie", "nein", "1 Min.", 1, ["vorlage:uebergang"]),
  u("organisieren", "methode", "Methode erkl\xE4ren", "eine Methode neu oder selten ist", "die Methode (aus dem Katalog)", "Tafel: Ablauf\xFCbersicht mit Runden und Rollen", "nein", "2\u20133 Min.", 2, ["vorlage:uebersicht"]),
  u("organisieren", "partner", "Partner finden", "zu zweit gearbeitet wird", "Art (Sitznachbar, Zufall, wer fertig ist)", "Tafel: Regel; Ger\xE4t: Partnername", "optional", "1\u20132 Min.", 1, ["vorlage:partnersuche"]),
  u("organisieren", "gruppen", "Raum, Gruppen und Rollen", "Gruppen, Rollen oder eine Aufstellung im Raum gebraucht werden", "Gruppenzahl, Bildung (Tisch, Zufall, Lehrkraft), Rollen, Aufstellung (Kreis, Ecken, Linie, Podium, St\xE4nde)", "Tafel: Raumskizze mit Gruppen; Ger\xE4t: Gruppe und Rolle; Lehrkraft: Gruppenliste", "optional", "2\u20133 Min.", 2, [], true),
  u("organisieren", "lernort", "Lernort w\xE4hlen", "Sch\xFCler den Platz wechseln oder w\xE4hlen", "Orte", "Tafel: Orte; Ger\xE4t: Auswahl", "optional", "1 Min.", 1, ["ci:lernort"]),
  u("organisieren", "runden", "Runden und Timer", "gewechselt oder rotiert wird, oder einfach Zeit l\xE4uft", "Rundenzahl, Zeit pro Runde, wer wohin wechselt", "Tafel: Runde x von n, Countdown, Wechselsignal; Lehrkraft: N\xE4chste Runde", "optional", "nach Runden", 5, [], true),
  u("organisieren", "zufall", "Zufall", "jemand oder etwas ausgelost wird", "was gezogen wird (Name, Zettel, Begriff, W\xFCrfel)", "Tafel: Ziehung", "nein", "1 Min.", 1, [], true),
  u("gespraech", "unterrichtsgespraech", "Unterrichtsgespr\xE4ch", "eine Frage gemeinsam entwickelt wird", "Leitfrage, ggf. Impuls", "Tafel: Leitfrage und Mitschrift; Lehrkraft: Impulse und Erwartungshorizont", "nein", "5\u201315 Min.", 10, ["vorlage:sammlung"]),
  u("gespraech", "sammeln", "Sammeln", "Ideen oder Vorwissen zusammengetragen werden", "Frage", "Tafel: Sammelfl\xE4che, Lehrkraft ordnet", "nein", "5\u201310 Min.", 7, ["vorlage:sammlung"]),
  u("gespraech", "procontra", "Pro und Contra", "abgewogen oder debattiert wird", "Streitfrage", "Tafel: zwei Spalten", "nein", "10\u201315 Min.", 12, ["ci:sammlung_procontra"]),
  u("gespraech", "kleingespraech", "Partner- oder Gruppengespr\xE4ch", "erst im Kleinen gesprochen wird", "Frage, Zeit", "Tafel: Frage und Timer", "nein", "3\u201310 Min.", 5, ["ci:partnerphase"]),
  u("arbeiten", "buch", "Im Buch", "Aufgaben aus dem Schulbuch bearbeitet werden", "Buchseite und Aufgaben (z. B. S. 34, Nr. 3\u20134); am besten ein Foto der Seite", "Tafel: Aufgabe, Zeit, Zusammenarbeit; Lehrkraft: L\xF6sungsfolie", "nein", "10\u201320 Min.", 15, ["ci:arbeitsphase_analog"]),
  u("arbeiten", "arbeitsblatt", "Mit einem Arbeitsblatt", "ein Blatt ausgeteilt wird", "das Blatt aus dem Material oder als Foto", "Tafel: Aufgabe, Zeit, Zusammenarbeit; Lehrkraft: L\xF6sungsfolie", "nein", "10\u201320 Min.", 15, ["ci:arbeitsphase_analog"]),
  u("arbeiten", "geraet", "Am Ger\xE4t", "digital ge\xFCbt wird", "\xDCbung aus dem Fundament oder erstellen lassen", "Ger\xE4t: die \xDCbung; Lehrkraft: Fortschritt der Klasse", "ja", "10\u201320 Min.", 15, ["ci:einzelphase"]),
  u("arbeiten", "material", "Mit Material", "etwas ausgeteilt wird, an dem gearbeitet wird: Bruchkasten, Atlas, Bildkarten, Modell", "was ausgeteilt wird, Auftrag", "Tafel: Auftrag und Zeit; Lehrkraft: Liste \u201EWas muss raus?\u201C", "nein", "10\u201320 Min.", 15, ["ci:arbeitsphase_analog"], true),
  u("arbeiten", "experiment", "Experiment", "Sch\xFCler selbst experimentieren", "Fragestellung, Material, Sicherheitshinweise", "Tafel: Frage, Sicherheit, Schritte Vermutung \u2013 Durchf\xFChrung \u2013 Beobachtung \u2013 Auswertung; Ger\xE4t: Protokoll auf Wunsch; Lehrkraft: Materialliste", "optional", "15\u201330 Min.", 20, ["ci:arbeitsphase_analog"], true),
  u("arbeiten", "stationen", "An Stationen", "an mehreren Stationen gearbeitet wird", "Stationen mit Material und Auftrag; Wechsel frei oder getaktet", "Tafel: Stations\xFCbersicht, ggf. Runden; Ger\xE4t: Laufzettel", "optional", "20\u201345 Min.", 30, ["ci:arbeitsphase_analog"]),
  u("arbeiten", "gemeinsam", "Gemeinsam \xFCben", "die Klasse eine Aufgabe zusammen l\xF6st und die Lehrkraft f\xFChrt", "die Aufgabe", "Tafel: Aufgabe gro\xDF und Mitschrift der L\xF6sung", "nein", "5\u201315 Min.", 10, ["ci:klassenmodus"]),
  u("arbeiten", "team", "Teamarbeit", "Gruppen wirklich zusammenarbeiten und ein Ergebnis entsteht", "Gruppenzahl und Bildung, Aufgabe gleich oder je Gruppe, Rollen, was am Ende herauskommt", "Tafel: Gruppen, Auftrag, Zeit; Ger\xE4t: Gruppe, Rolle, Material", "optional", "20\u201345 Min.", 25, ["ci:gruppenphase"]),
  u("vorstellen", "spiegeln", "Bildschirm spiegeln", "jemand am Ger\xE4t gearbeitet hat", "nichts", "Tafel: Ger\xE4t des Sch\xFClers; Lehrkraft: Auswahl, wer", "ja", "2\u20135 Min. je Ergebnis", 5, [], true),
  u("vorstellen", "foto", "Foto an die Tafel", "auf Papier gearbeitet wurde: Heft, Plakat, Modell", "nichts", "Tafel: Foto, auch per Dokumentenkamera", "optional", "2\u20135 Min. je Ergebnis", 5, [], true),
  u("vorstellen", "galerie", "Galerie", "mehrere Ergebnisse verglichen werden", "Anzahl", "Tafel: Ergebnisse nebeneinander", "optional", "5\u201310 Min.", 7, [], true),
  u("vorstellen", "vortrag", "Vortrag", "eine Gruppe oder Person vorne pr\xE4sentiert", "Reihenfolge, Zeit pro Vortrag", "Tafel: Folie oder Foto der Gruppe, Timer; Lehrkraft: Reihenfolge", "optional", "3\u20135 Min. je Vortrag", 10, [], true),
  u("vorstellen", "feedback", "Feedback nach Kriterien", "Zuh\xF6rer R\xFCckmeldung geben: Galeriegang, Pecha Kucha, Peer-Evaluation", "Kriterien oder Vorlage", "Ger\xE4t: Feedbackraster; Tafel: Zusammenfassung", "ja", "3\u20135 Min.", 4, [], true),
  u("live", "kartenabfrage", "Kartenabfrage", "Ideen oder Vorwissen von allen kommen sollen", "Frage", "Ger\xE4t: Eingabe; Tafel: Karten, die die Lehrkraft clustert", "ja", "5\u201310 Min.", 7, ["ci:kartenabfrage"]),
  u("live", "abstimmung", "Abstimmung", "eine Entscheidung oder Einsch\xE4tzung gefragt ist", "Frage und Antworten; auf Wunsch zweimal abstimmen und vergleichen", "Ger\xE4t: Auswahl; Tafel: Ergebnis", "ja", "2\u20135 Min.", 3, ["ci:abstimmung"]),
  u("live", "positionierung", "Positionierung", "Zustimmung auf einer Skala gefragt ist", "These, Skala", "Ger\xE4t: Schieberegler; Tafel: Verteilung", "ja", "2\u20135 Min.", 3, ["ci:positionierung"]),
  u("live", "wortwolke", "Wortwolke", "spontane Begriffe gesammelt werden", "Frage", "Ger\xE4t: Eingabe; Tafel: Wolke", "ja", "2\u20133 Min.", 2, [], true),
  u("spielen", "quiz", "Quiz", "Wissen spielerisch abgefragt wird", "Fragen oder erstellen lassen; alle am Ger\xE4t oder per Handzeichen", "Tafel: Frage, Countdown, Aufl\xF6sung, Rangliste; Ger\xE4t: Antwortfeld", "optional", "5\u201315 Min.", 10, [], true),
  u("spielen", "teamspiel", "Teamspiel mit Punktestand", "Teams gegeneinander antreten: Jeopardy, Bingo, Buchstaben-Duell", "Spielart, Fragen, Teams", "Tafel: Spielbrett und Punktestand; Lehrkraft: Punkte vergeben", "optional", "10\u201320 Min.", 15, [], true),
  u("spielen", "ratespiel", "Ratespiel", "Begriffe umschrieben oder erraten werden: Tabu, Zwei Wahrheiten eine L\xFCge", "Begriffe oder Karten", "Ger\xE4t: geheime Karte; Tafel: Zufall und Timer", "optional", "10\u201315 Min.", 12, [], true),
  u("spielen", "rollenspiel", "Rollenspiel und Szene", "gespielt wird: Rollenspiel, hei\xDFer Stuhl, Talkshow, Standbild", "Situation, Rollen", "Ger\xE4t: Rollenkarte je Sch\xFCler; Tafel: B\xFChne und Beobachtungsauftr\xE4ge", "optional", "15\u201330 Min.", 20, [], true),
  u("spielen", "bewegung", "Bewegungsspiel", "sich bewegt wird: Wurfball-Kette, TPR", "Regel", "Tafel: Regel und Timer", "nein", "5\u201310 Min.", 7),
  u("beenden", "reflexion", "Reflexion", "Sch\xFCler auf ihr Lernen schauen: F\xFCnf-Finger, Zielscheibe, Two Stars and a Wish", "Form", "Tafel: Reflexionsfrage oder Grafik; Ger\xE4t: Eingabe auf Wunsch", "optional", "3\u20135 Min.", 4, ["ci:reflexion"]),
  u("beenden", "exit", "Exit-Ticket", "ein kurzer Lernstand erhoben wird", "ein bis drei Fragen", "Ger\xE4t: Fragen; Lehrkraft: Auswertung f\xFCr die n\xE4chste Stunde", "ja", "3\u20135 Min.", 4, ["ci:reflexion"]),
  u("beenden", "hausaufgabe", "Hausaufgabe", "eine Aufgabe f\xFCr zu Hause gestellt wird", "Aufgabe (oft Buchseite und Nummern)", "Tafel: Hausaufgabe; Ger\xE4t: Eintrag f\xFCr zu Hause", "optional", "1\u20132 Min.", 2, ["ci:aufgabenerklaerung"]),
  u("beenden", "ausblick", "Ausblick", "die n\xE4chste Stunde angek\xFCndigt wird", "Thema der n\xE4chsten Stunde", "Tafel: Ausblicksfolie", "nein", "1\u20132 Min.", 2, ["vorlage:fokus"]),
  u("beenden", "ritual", "Ritual", "jede Stunde gleich endet", "Art des Rituals", "Tafel: Ritualfolie", "nein", "1\u20133 Min.", 2)
].map((x, i) => ({ ...x, reihenfolge: (i + 1) * 10, ist_aktiv: true }));
var PLENUM = ["kartenabfrage", "abstimmung", "positionierung", "sammlung"];
function kategorieAbleiten(b2) {
  if (b2.kategorie && KATEGORIEN[b2.kategorie]) return b2.kategorie;
  if (b2.typ && ALT_TYP[b2.typ]) return ALT_TYP[b2.typ];
  const folien = b2.folien || [];
  if (b2.art === "uebung") return "arbeiten";
  if (!folien.length) return "frei";
  if (folien.some((f) => ["begruessung", "start"].includes(f.standard))) return "einsteigen";
  if (folien.some((f) => f.standard === "reflexion")) return "beenden";
  if (folien.some((f) => PLENUM.includes(f.standard))) return "live";
  if (folien.some((f) => f.standard === "sammlung_procontra" || f.vorlage === "sammlung")) return "gespraech";
  if (folien.some((f) => f.folientyp === "aufgabe")) return "arbeiten";
  if (folien.every((f) => ["organisation", "methode"].includes(f.folientyp))) return "organisieren";
  return "zeigen";
}
var VORLAGE_START = {
  fokus: { titel: "Was meinst du dazu?", satz: "Hier steht gleich der Impuls f\xFCr diese Stunde." },
  sicherung: { titel: "Das merken wir uns", punkte: ["Erster Merkpunkt", "Zweiter Merkpunkt"] },
  uebergang: { titel: "Jetzt: \u2026", sozialform: "PL", satz: "Gleich geht es weiter mit \u2026" },
  uebersicht: { titel: "So l\xE4uft es ab", untertitel: "", phasen: [{ name: "Schritt 1", sozialform: "EA", satz: "\u2026" }, { name: "Schritt 2", sozialform: "PA", satz: "\u2026" }] },
  partnersuche: { partnersuche: "nachbar" },
  sammlung: { titel: "Wir sammeln", frage: "Leitfrage \u2026" }
};
var neueFolienId = (k) => `${k}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
function folienAusRezept(rezept = []) {
  return rezept.map((r) => {
    const [art, key] = String(r).split(":");
    if (art === "ci") {
      const s = STANDARD_FOLIEN.find((x) => x.key === key);
      if (!s) return null;
      return s.ci ? { id: neueFolienId(key), vorlage: "standard", standard: s.key, folientyp: s.folientyp, titel: s.titel?.[0] || s.name } : { ...s.folie, id: neueFolienId(key) };
    }
    if (art === "vorlage" && FOLIEN_VORLAGEN[key]) {
      return { id: neueFolienId(key), status: "fertig", vorlage: key, folientyp: FOLIEN_VORLAGEN[key].folientyp, ...VORLAGE_START[key] || { titel: FOLIEN_VORLAGEN[key].name } };
    }
    return null;
  }).filter(Boolean);
}
function mitKategorie(b2, kategorie, uk, folienAnlegen = true) {
  const neu = { ...b2, kategorie, unterkategorie: uk?.schluessel || null };
  if (kategorie === "arbeiten") neu.art = "uebung";
  else if (b2.art === "uebung") neu.art = "inhalt";
  if (!b2.titel || b2.titel_auto) {
    neu.titel = kategorie === "frei" ? "" : uk?.name || KATEGORIEN[kategorie]?.label || "";
    neu.titel_auto = true;
  }
  if (!b2.minuten && uk?.minuten) neu.minuten = uk.minuten;
  const folien = uk && folienAnlegen ? folienAusRezept(uk.folien) : [];
  if (folien.length) {
    neu.folien = [...b2.folien || [], ...folien];
    neu.zustand = "geplant";
  }
  return neu;
}
var zustand = (b2) => b2.zustand || ((b2.folien || []).length ? "fertig" : "geplant");

// src/lib/stundenbaukasten.js
var hatMethode = (b2) => b2.art === "methode" && !istFreieMethode(b2);
var neueId = () => `b${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
var neuerBaustein = (art, daten = {}) => ({ id: neueId(), art, titel: "", beschreibung: "", minuten: null, geraet: "tafel", folien: [], annahmen: [], ...daten });
function bausteinTyp(b2) {
  if (hatMethode(b2)) return "methode";
  return kategorieAbleiten(b2);
}
var istOffen = (b2) => zustand(b2) === "geplant";
var neuePhase = (name = "") => ({ id: `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`, name });
function normalisieren(bk) {
  let phasenfolge = Array.isArray(bk.phasenfolge) ? [...bk.phasenfolge] : null;
  let bausteine = (bk.bausteine || []).map((b2) => {
    if (!b2.typ) return { ...b2 };
    const { typ, ...rest } = b2;
    return { ...rest, kategorie: rest.kategorie || ALT_TYP[typ] || void 0 };
  });
  if (!phasenfolge) {
    phasenfolge = [];
    let aktuell = null;
    bausteine.forEach((b2) => {
      if (!aktuell || b2.phase) {
        aktuell = neuePhase(b2.phase || "");
        phasenfolge.push(aktuell);
      }
      b2.phase_id = aktuell.id;
    });
  }
  if (!phasenfolge.length) phasenfolge.push(neuePhase(""));
  const ids = phasenfolge.map((p) => p.id);
  const letzte = ids[ids.length - 1];
  bausteine.forEach((b2) => {
    if (!ids.includes(b2.phase_id)) b2.phase_id = letzte;
  });
  bausteine.forEach((b2, i) => {
    if (b2.methode_gruppe || b2.art !== "methode" || !/– Abschluss$/.test(b2.titel || "")) return;
    const vorn = bausteine.slice(0, i).reverse().find((x) => x.art === "methode" && x.methode === b2.methode);
    if (vorn) {
      vorn.methode_gruppe = vorn.methode_gruppe || vorn.id;
      b2.methode_gruppe = vorn.methode_gruppe;
    }
  });
  bausteine = phasenfolge.flatMap((p) => bausteine.filter((b2) => b2.phase_id === p.id));
  bausteine.forEach((b2, i) => {
    const p = phasenfolge.find((x) => x.id === b2.phase_id);
    b2.phase = i === 0 || bausteine[i - 1].phase_id !== b2.phase_id ? p?.name || "" : "";
  });
  return { ...bk, phasenfolge, bausteine };
}

// .tmpcheck/kat2.mjs
var ok = 0;
var fail = 0;
var t2 = (name, c) => {
  if (c) ok++;
  else {
    fail++;
    console.log("FEHLER", name);
  }
};
var b = (id, x = {}) => ({ id, art: "inhalt", titel: id, folien: [], ...x });
t2("frei", bausteinTyp(b("l")) === "frei");
t2("uebung", bausteinTyp({ ...b("u"), art: "uebung" }) === "arbeiten");
t2("live", bausteinTyp(b("k", { folien: [{ standard: "abstimmung" }] })) === "live");
t2("einsteigen", bausteinTyp(b("e", { folien: [{ standard: "begruessung" }] })) === "einsteigen");
t2("beenden", bausteinTyp(b("r", { folien: [{ standard: "reflexion" }] })) === "beenden");
t2("alt regie", bausteinTyp(b("x", { typ: "regie" })) === "organisieren");
var n = normalisieren({ bausteine: [b("x", { typ: "praesentieren" }), b("y", { typ: "leer" })] });
t2("migration typ weg", n.bausteine.every((x) => x.typ === void 0));
t2("migration kat", n.bausteine[0].kategorie === "vorstellen" && n.bausteine[1].kategorie === "frei");
var buch = UNTERKATEGORIEN.find((x) => x.schluessel === "buch");
var k1 = mitKategorie(neuerBaustein("inhalt"), "arbeiten", buch);
t2("titel", k1.titel === "Im Buch" && k1.titel_auto);
t2("folien", k1.folien.length === 1 && k1.folien[0].standard === "arbeitsphase_analog");
t2("geplant", zustand(k1) === "geplant" && istOffen(k1));
t2("art", k1.art === "uebung" && k1.minuten === 15);
var k2 = mitKategorie({ ...k1, titel: "Mein Titel", titel_auto: false }, "gespraech", null);
t2("titel bleibt", k2.titel === "Mein Titel" && k2.art === "inhalt" && k2.unterkategorie === null);
var k3 = mitKategorie(neuerBaustein("inhalt"), "frei", null);
t2("frei leer", k3.titel === "" && k3.folien.length === 0 && zustand(k3) === "geplant");
t2("fertig mit folien", zustand(b("f", { folien: [{}] })) === "fertig");
t2("ohne anlegen", mitKategorie(k1, "arbeiten", buch, false).folien.length === 1);
console.log(`${ok} OK, ${fail} Fehler`);
