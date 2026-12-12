import React from 'react';
import { toast } from 'sonner';
import { bausteinTyp, alsPhase, hatMethode, folienName } from '@/lib/stundenbaukasten';
import { werkstattFragen, ausarbeitenKarte } from '@/lib/kiBaukasten';
import { KATEGORIEN } from '@/lib/bausteinKatalog';
import { folieAusWunsch, folieUeberarbeiten, vorschlaegeZurPhase, fuelleVorlage, standardFolieFuellen } from '@/lib/kiStundenbau';
import { istBefuellbar } from '@/lib/befuellbareStandardfolien';
import { beraten, istFrage } from '@/lib/kiAssistent';

// Welche Art Folie der Assistent für eine Kategorie baut (2026-12-11; genauer, wenn eine Unterkategorie gewählt ist).
const ART_FUER_TYP = {
  frei: 'Inhaltsfolie', einsteigen: 'Einstiegsfolie (Ritual, Stundenüberblick, Anknüpfen oder Impuls)', zeigen: 'Inhaltsfolie (die Lehrkraft zeigt oder erklärt)',
  organisieren: 'Methodenfolie (Phase ankündigen) oder Organisationsfolie', gespraech: 'Impuls- oder Fokusfolie mit Leitfrage für ein Gespräch',
  arbeiten: 'Aufgabenfolie (Schüler bearbeiten eine Aufgabe)', vorstellen: 'Folie, auf der Schüler ihre Ergebnisse präsentieren',
  live: 'Sammlung oder Abstimmung (alle geben ein, die Tafel zeigt das Ergebnis)', spielen: 'Spielfolie (Regel, Ablauf, Punktestand)',
  beenden: 'Abschlussfolie (Reflexion, Hausaufgabe oder Ausblick)', methode: 'Folie passend zur Methode',
};
const PLATZHALTER = {
  frei: 'Was soll hier passieren?', einsteigen: 'z. B. „Bild einer leeren Innenstadt, Frage: Was ist hier passiert?“',
  zeigen: 'z. B. „Drei Folien, die erklären, wie man den Kreisumfang berechnet“',
  organisieren: 'z. B. „Kündige die Partnerarbeit an: zu zweit, 5 Minuten“', gespraech: 'z. B. „Leitfrage: Warum lügen Werbeplakate nie ganz?“',
  arbeiten: 'z. B. „Buch S. 34, Nr. 3–4, mit dem Nachbarn, 15 Minuten“', vorstellen: 'z. B. „Zwei Paare stellen ihre Mindmap vor“',
  live: 'z. B. „Umfrage: Wie sicher fühlst du dich beim Thema?“', spielen: 'z. B. „Quiz mit zehn Fragen zur Bruchrechnung“',
  beenden: 'z. B. „Exit-Ticket mit zwei Fragen zum Kreisumfang“', methode: 'Antworte auf die Fragen oder sag, was anders sein soll',
};

/**
 * Gespräch des schwebenden Assistenten mit einer Karte (Etappe 6, vorher unten im Seiteneditor):
 * Werkstatt-Rückfragen beim Ausarbeiten, Methodenvorlage füllen, Folie ändern (Fokus Folie) oder neue Folie
 * dahinter bauen (Fokus Karte). Fragen („…?“) beantwortet er als Berater, ohne etwas zu bauen.
 * nr/setNr = gerade gezeigte Folie (gemeinsam mit der Karten-Schublade).
 */
export default function useKartenAssistent({ b, stunde, bk, stundeKi, nr, setNr, ebene, ausarbeiten, finde, onAendern, onEbene }) {
  const folien = b.folien || [];
  const [denkt, setDenkt] = React.useState(false);
  const [fragen, setFragen] = React.useState(null);
  const typ = bausteinTyp(b);
  const uk = b.unterkategorie && typ !== 'methode' ? finde(typ, b.unterkategorie) : null;
  const folienArt = uk ? `${KATEGORIEN[typ]?.label} – ${uk.name}. Erzeugt: ${uk.erzeugt}` : ART_FUER_TYP[typ] || 'Inhaltsfolie';
  const methodenVorlage = hatMethode(b) && b.vorlage && folien.length > 0;
  const startWerkstatt = ausarbeiten && !methodenVorlage && !b.ausgearbeitet;
  const [werkstatt, setWerkstatt] = React.useState(startWerkstatt);
  const [wsFragen, setWsFragen] = React.useState(null);
  const i = Math.min(nr, Math.max(folien.length - 1, 0));
  const folie = folien[i];
  const modus = ebene === 'folie' && folie ? 'aendern' : 'neu';
  const gespraech = b.gespraech || [];

  React.useEffect(() => { setFragen(null); }, [b.id]);
  React.useEffect(() => { setWerkstatt(startWerkstatt); setWsFragen(null); }, [b.id, ausarbeiten]); // eslint-disable-line react-hooks/exhaustive-deps
  React.useEffect(() => {
    if (!werkstatt || wsFragen) return;
    let ab = false;
    setDenkt(true);
    werkstattFragen(stundeKi, b, uk)
      .then((r) => { if (!ab) setWsFragen(r || { fragen: [] }); })
      .catch(() => { if (!ab) setWsFragen({ fragen: [] }); })
      .finally(() => { if (!ab) setDenkt(false); });
    return () => { ab = true; setDenkt(false); };
  }, [b.id, werkstatt]); // eslint-disable-line react-hooks/exhaustive-deps
  // Methodenvorlage: der Assistent stellt zuerst seine Fragen, jeweils mit fertigem Vorschlag.
  React.useEffect(() => {
    if (!methodenVorlage || fragen) return;
    let ab = false;
    setDenkt(true);
    vorschlaegeZurPhase(stundeKi, alsPhase(b), folien)
      .then((r) => { if (!ab) setFragen(r || { fragen: [] }); })
      .catch(() => { if (!ab) setFragen({ fragen: [] }); })
      .finally(() => { if (!ab) setDenkt(false); });
    return () => { ab = true; setDenkt(false); };
  }, [b.id, methodenVorlage]); // eslint-disable-line react-hooks/exhaustive-deps

  const setze = (patch) => onAendern({ ...b, ...patch });
  const merken = (eintraege, patch = {}) => setze({ ...patch, gespraech: [...gespraech, ...eintraege].slice(-30) });

  const senden = async (eingabe) => {
    const wunsch = (eingabe || '').trim();
    if (!wunsch || denkt) return false;
    setDenkt(true);
    const phase = alsPhase(b);
    try {
      // Frage statt Auftrag: beraten, nur bauen, wenn die Lehrkraft das ausdrücklich will.
      if (!werkstatt && !methodenVorlage && istFrage(wunsch)) {
        const r = await beraten({ stunde, bk, fokus: { ebene, bid: b.id, folie: i }, frage: wunsch, verlauf: gespraech });
        if (!r.bauen) { merken([{ role: 'user', content: wunsch }, { role: 'assistant', content: r.antwort }]); return true; }
      }
      if (werkstatt) {
        const entscheidungen = [...(wsFragen?.fragen || []).map((q) => `${q.frage} Vorschlag: ${q.vorschlag}`), `Antwort der Lehrkraft: ${wunsch}`].join('\n');
        const neu = await ausarbeitenKarte(stundeKi, b, uk, entscheidungen);
        merken([{ role: 'user', content: wunsch }, { role: 'assistant', content: `Ich habe die Karte ausgearbeitet (${neu.folien.length} Folie${neu.folien.length === 1 ? '' : 'n'}). Schau sie dir in der Vorschau an und sag mir, was ich ändern soll. Wenn alles passt: „Fertig“.` }], { folien: neu.folien, vorlage: false, ausgearbeitet: true });
        setWerkstatt(false); setWsFragen(null); setNr(0); onEbene?.('folie');
      } else if (methodenVorlage) {
        const entscheidungen = [...(fragen?.fragen || []).map((q) => `${q.frage} Vorschlag: ${q.vorschlag}`), `Antwort der Lehrkraft: ${wunsch}`].join('\n');
        const neu = await fuelleVorlage(stundeKi, phase, folien, entscheidungen);
        merken([{ role: 'user', content: wunsch }, { role: 'assistant', content: `Ich habe die ${neu.length} Folien der Methode mit den Inhalten deiner Stunde gefüllt. Sag mir, was du noch ändern möchtest.` }], { folien: neu, vorlage: false, ausgearbeitet: true });
        onEbene?.('folie');
      } else if (modus === 'aendern' && istBefuellbar(folie)) {
        // Befüllbare Standardfolie: bleibt dieselbe Folie, nur Aufgabe, Sozialform und Minuten werden gesetzt.
        const neu = await standardFolieFuellen(stundeKi, phase, folie, wunsch);
        merken([{ role: 'user', content: wunsch }, { role: 'assistant', content: `Ich habe Folie ${i + 1} „${folienName(neu)}“ gefüllt${neu.inhalt ? `: „${neu.inhalt}“` : ''}.` }], { folien: folien.map((f, j) => (j === i ? neu : f)) });
      } else if (modus === 'aendern') {
        const neu = await folieUeberarbeiten(stundeKi, phase, folie, wunsch);
        merken([{ role: 'user', content: wunsch }, { role: 'assistant', content: `Ich habe Folie ${i + 1} „${neu.titel || folienName(neu)}“ überarbeitet.` }], { folien: folien.map((f, j) => (j === i ? neu : f)) });
      } else {
        const neu = await folieAusWunsch(stundeKi, phase, folienArt, wunsch, folien, true);
        const pos = folien.length ? i + 1 : 0;
        const liste = [...folien]; liste.splice(pos, 0, neu);
        merken([{ role: 'user', content: wunsch }, { role: 'assistant', content: `Ich habe die Folie „${neu.titel || folienName(neu)}“ erstellt. Du kannst sie jetzt ändern lassen oder eine weitere dahinter bauen.` }], { folien: liste });
        setNr(pos); onEbene?.('folie');
      }
      return true;
    } catch {
      toast.error('Der Assistent hat nicht geantwortet. Bitte noch einmal versuchen.');
      return false;
    } finally { setDenkt(false); }
  };

  const platzhalter = methodenVorlage || werkstatt ? PLATZHALTER.methode
    : modus === 'aendern' && istBefuellbar(folie) ? 'Was steht an? z. B. „Buch S. 34, Nr. 3–4, mit dem Nachbarn, 15 Minuten“'
      : modus === 'aendern' ? `Was soll an Folie ${i + 1} anders werden? Oder frag mich etwas …`
        : uk ? `Neue Folie: ${uk.braucht}` : PLATZHALTER[typ] || PLATZHALTER.frei;

  return { typ, uk, denkt, werkstatt, setWerkstatt, wsFragen, fragen, methodenVorlage, gespraech, folienNr: i, modus, senden, platzhalter };
}
