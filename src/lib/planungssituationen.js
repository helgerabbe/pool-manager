// Planungssituationen (Etappe 8, Konzept „Planungssituationen“, 2026-12-12).
// Wer eine neue Stunde anlegt, wird zuerst gefragt, was er braucht. Die gewählte Situation liegt in
// stundenbau.situation und stellt das Verhalten des Assistenten ein: wie viel er nachfragt, wie viel er selbst
// entscheidet, wie genau er sich an Vorgaben hält. Die Oberfläche bleibt für alle gleich.
import { Zap, UserRoundCog, ListChecks, BookOpen, Lightbulb, PenLine, Presentation, StepForward, Recycle, Hand } from 'lucide-react';

export const GRUPPEN = [
  ['schnell', 'Schnell'],
  ['vorstellung', 'Mit Vorstellung'],
  ['bestehend', 'Bestehendes nutzen'],
];

// ki = Verhalten im Gespräch; bau = Zusatz für die Grobplanung; ganz = der Wunsch beschreibt die ganze Stunde.
export const SITUATIONEN = [
  { k: 'schnell', gruppe: 'schnell', icon: Zap, titel: 'Schnell für morgen', satz: 'Eine einfache Stunde, ohne viel Aufwand',
    platzhalter: 'z. B. „Brüche kürzen, Erweitern hatten wir schon“',
    ki: 'Die Lehrkraft hat wenig Zeit (Notlage). Frag fast nichts nach, entscheide selbst, halte alles einfach und alltagstauglich. Biete Verbesserungen höchstens in einem Satz an.',
    bau: 'Eine ganz einfache, sichere Stunde für eine Lehrkraft, die keine Zeit hat: kurzer Einstieg, das Neue mit ein paar Erklärfolien zeigen (zeigen/foliensatz), eine Übung, die die Schüler allein bearbeiten können, kurz sichern, Abschluss. 4 bis 5 Bausteine, keine Methoden, nichts, was Vorbereitung oder Material braucht, das nicht da ist.' },
  { k: 'vertretung', gruppe: 'schnell', icon: UserRoundCog, titel: 'Vertretungsstunde', satz: 'Fremde Klasse oder eine Vertretung vorbereiten',
    platzhalter: 'z. B. „Ich vertrete morgen die 7c in Bio, Thema Fotosynthese“',
    ki: 'Es geht um eine Vertretungsstunde: entweder vertritt die Lehrkraft selbst eine fremde Klasse, oder sie bereitet eine Stunde für eine Vertretung vor. Frag höchstens, welches von beiden, sowie Klasse, Fach und Thema, falls unbekannt. Die Stunde muss ohne Vorwissen über die Klasse funktionieren und für eine fremde Lehrkraft verständlich sein.',
    bau: 'Eine Vertretungsstunde: robust, ohne Vorwissen über die Klasse, klar angeleitet, mit einer Übung, die die Schüler selbstständig bearbeiten. Keine Methoden, die die Klasse kennen muss.', ganz: true },
  { k: 'uebung', gruppe: 'schnell', icon: ListChecks, titel: 'Nur eine Übung', satz: 'Ich beschreibe die Übung, du baust sie',
    platzhalter: 'z. B. „Sie sollen die Satzglieder in 10 Sätzen bestimmen“',
    ki: 'Die Lehrkraft will nur eine Übung, keine ganze Stunde. Frag nur, was für die Übung nötig ist. Schlage keine weiteren Phasen vor.',
    bau: 'Nur die Übung, die die Lehrkraft beschreibt (kategorie arbeiten), davor höchstens eine Begrüßung. Keine weiteren Bausteine.', ganz: true },
  { k: 'material', gruppe: 'vorstellung', icon: BookOpen, titel: 'Ich habe Material', satz: 'Buchseite oder Arbeitsheft, dazu ein Schwerpunkt',
    platzhalter: 'z. B. „Buch S. 34, Nr. 3–5. Wichtig: das Kürzen, da hapert es“',
    ki: 'Die Lehrkraft hat Material (Buchseite, Arbeitsheft, Arbeitsblatt) und einen Schwerpunkt. Baue streng auf diesem Material auf und lege den Schwerpunkt dorthin, wo sie es sagt. Frag nach Seite, Aufgaben und Schwerpunkt, falls sie fehlen. Ein Foto der Seite kann sie in einer Karte „Arbeiten und üben – Im Buch“ hochladen.',
    bau: 'Die Stunde baut auf dem Material der Lehrkraft auf (Buchseite, Arbeitsheft); Aufgaben daraus (arbeiten/buch oder arbeiten/arbeitsblatt), der genannte Schwerpunkt bekommt eine eigene Erklärung.', ganz: true },
  { k: 'idee', gruppe: 'vorstellung', icon: Lightbulb, titel: 'Ich habe eine Idee', satz: 'Gute Stunde, mach mir Vorschläge',
    platzhalter: 'z. B. „Sie sollen sich intensiv damit beschäftigen und danach präsentieren“',
    ki: 'Die Lehrkraft will eine gute, abwechslungsreiche Stunde und hat eine ungefähre Vorstellung, aber noch keinen Weg. Frag nach, was ihr wichtig ist und was sie über die Klasse und das Thema weiß (eine Frage auf einmal). Mach konkrete Vorschläge, auch methodisch, und begründe sie kurz.',
    bau: 'Eine abwechslungsreiche, schüleraktive Stunde, die zur Vorstellung der Lehrkraft passt; Methoden, wo sie dem Thema dienen.' },
  { k: 'genau', gruppe: 'vorstellung', icon: PenLine, titel: 'Ich weiß genau, was ich will', satz: 'Ich beschreibe die Stunde, du baust sie so',
    platzhalter: 'z. B. „Einstieg mit einem Bild, dann Gruppenarbeit zu drei Quellen, dann …“',
    ki: 'Die Lehrkraft weiß genau, was sie will. Baue genau das nach, ohne es umzudeuten oder zu „verbessern“. Frag nur, wenn etwas wirklich unklar ist. Keine ungefragten Ratschläge.',
    bau: 'Übernimm GENAU den beschriebenen Ablauf der Lehrkraft, in ihrer Reihenfolge, ohne etwas wegzulassen, hinzuzufügen oder umzudeuten.', ganz: true },
  { k: 'erklaeren', gruppe: 'vorstellung', icon: Presentation, titel: 'Ein Erklär-Foliensatz', satz: 'Das Thema Schritt für Schritt erklären',
    platzhalter: 'z. B. „Wie funktioniert der Wasserkreislauf, Klasse 5“',
    ki: 'Die Lehrkraft braucht vor allem einen guten Foliensatz, der ein Thema Schritt für Schritt und anschaulich erklärt. Frag nach Thema, Vorwissen der Klasse und dem, was am Ende sitzen soll.',
    bau: 'Der Schwerpunkt ist ein Erklär-Foliensatz (zeigen/foliensatz), der das Thema Schritt für Schritt erklärt; davor ein kurzer Einstieg, danach ein Merksatz (zeigen/merksatz).', ganz: true },
  { k: 'weiter', gruppe: 'bestehend', icon: StepForward, titel: 'Weitermachen', satz: 'Letzte Stunde nicht fertig oder es saß noch nicht',
    platzhalter: 'z. B. „Die Gruppenarbeit ist nicht fertig geworden“',
    ki: 'Die Lehrkraft will an die letzte Stunde anschließen: etwas wurde nicht fertig oder saß noch nicht. Frag, was offen blieb, falls das nicht schon bekannt ist. Plane auffangen, wiederholen, fortsetzen.',
    bau: 'Eine Folgestunde: an die letzte Stunde anknüpfen (einsteigen/anknuepfen), Offenes zu Ende bringen oder auffangen, dann fortsetzen.', ganz: true },
  { k: 'wiederverwenden', gruppe: 'bestehend', icon: Recycle, titel: 'Stunde wiederverwenden', satz: 'Vom letzten Jahr oder aus der Parallelklasse',
    platzhalter: 'z. B. „Wie letztes Jahr, aber nur 45 Minuten und eine schwächere Gruppe“',
    ki: 'Die Lehrkraft will eine vorhandene Stunde wiederverwenden und anpassen (Zeit, Niveau, Klasse). Frag, welche Stunde und was anders sein soll. Eine vorhandene Stunde öffnet sie oben über die Stundenauswahl.',
    bau: 'Passe den beschriebenen Ablauf an die neuen Bedingungen an (Zeit, Niveau, Klasse).', ganz: true },
  { k: 'selbst', gruppe: null, icon: Hand, titel: 'Lass mich mal machen', satz: 'Ich schau mich erst mal um',
    ki: 'Die Lehrkraft möchte selbst arbeiten. Antworte nur auf das, was sie fragt, kurz, und schlage nichts ungefragt vor.' },
];

export const situation = (k) => SITUATIONEN.find((s) => s.k === k) || null;

/** Was der Assistent zuerst sagt, nachdem eine Situation gewählt ist. lage = was die App schon weiß. */
export function begruessung(k, lage = {}) {
  const zuletzt = lage.zuletzt ? `Zuletzt im Tagebuch: „${lage.zuletzt}“${lage.offen ? `; offen geblieben: ${lage.offen}` : ''}.` : '';
  switch (k) {
    case 'schnell': return [
      'Okay, wir machen es schnell.', zuletzt,
      'Sag mir in ein, zwei Sätzen, was morgen drankommen soll. Ich baue dir dann eine einfache Stunde mit ein paar Erklärfolien und einer Übung, ohne viel nachzufragen.',
    ].filter(Boolean).join('\n');
    case 'vertretung': return 'Vertretest du selbst eine fremde Klasse, oder bereitest du eine Stunde für eine Vertretung vor? Sag mir dazu Klasse, Fach und Thema.';
    case 'uebung': return 'Beschreib mir die Übung: Was sollen die Schüler tun, und woran? Ich baue sie dir als Karte, davor höchstens eine Begrüßung.';
    case 'material': return lage.material
      ? `Ich sehe, bei der Einheit liegt schon Material (${lage.material}). Welche Seite oder welche Aufgaben nimmst du, und worauf soll der Schwerpunkt liegen?`
      : 'Welche Buchseite oder welches Arbeitsheft nimmst du (Seite, Aufgaben), und worauf soll der Schwerpunkt liegen? Ein Foto der Seite kannst du später in der Übungskarte hochladen.';
    case 'idee': return 'Schön. Was ist dir an dieser Stunde besonders wichtig, und was sollen die Schüler am Ende können?';
    case 'genau': return 'Dann beschreib mir die Stunde so, wie du sie im Kopf hast, gern Schritt für Schritt. Ich baue sie genau so, ohne etwas umzudeuten.';
    case 'erklaeren': return 'Welches Thema soll der Foliensatz erklären, was wissen die Schüler schon, und was soll am Ende sitzen?';
    case 'weiter': return [zuletzt || (lage.letzteStunde ? `Die letzte Stunde war „${lage.letzteStunde}“.` : ''), 'Was ist offen geblieben oder saß noch nicht?'].filter(Boolean).join('\n');
    case 'wiederverwenden': return 'Welche Stunde möchtest du wiederverwenden, und was soll diesmal anders sein (Zeit, Niveau, Klasse)? Eine vorhandene Stunde der Einheit findest du auch oben in der Stundenauswahl.';
    default: return '';
  }
}

/** Was die App zur Einheit schon weiß, kurz für Begrüßung und KI (wissen = useEinheitWissen().data). */
export function lageAusWissen(wissen) {
  const t = wissen?.tagebuch?.[0];
  const mat = [...(wissen?.planung?.materialien || []), ...(wissen?.fachregister || []).flatMap((f) => f.lehrwerk_dateien || [])].map((d) => d.name).filter(Boolean);
  const verlauf = (wissen?.planung?.verlauf || []).map((v, i) => `${v.nr || i + 1}. ${v.titel}`);
  return {
    zuletzt: t ? [t.titel, t.inhalt].filter(Boolean).join(': ').slice(0, 160) : '',
    offen: t?.besonderheiten ? t.besonderheiten.slice(0, 160) : '',
    material: mat.slice(0, 3).join(', '),
    verlauf: verlauf.slice(0, 12).join(' · '),
  };
}
