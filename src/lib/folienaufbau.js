import { CI_BUTTONS, CI_FOLIENTYPEN, CI_RASTER, CI_SOZIALFORM, CI_TEXT } from '@/lib/folienCI';
import { CI_STANDARDFOLIEN } from '@/lib/folienCIStandard';
import { FOLIEN_ELEMENT } from '@/lib/folienElemente';
import { FOLIE_B, FOLIE_H } from '@/lib/kiFoliensatz';
import { STANDARD_FOLIEN } from '@/lib/standardFolienBibliothek';
import { vorlagenAufbau } from '@/lib/folienaufbauInhalt';
import { tabletAufbau } from '@/lib/folienaufbauTablet';

const pos = (x, max) => `${Math.round(100 * x / max)} %`;
const freieElemente = (liste) => (liste || []).map((el) => {
  const lage = Number.isFinite(el.x) && Number.isFinite(el.y)
    ? ` · links ${pos(el.x, FOLIE_B)}, oben ${pos(el.y, FOLIE_H)}` : '';
  return [`Freie Ebene${lage}`, FOLIEN_ELEMENT[el.typ]?.label || 'Nicht zugeordneter Baustein', el.text || el.label || 'Frei platziertes Element'];
});

export function folienaufbau(f, ansicht, vorschau) {
  const schueler = ansicht === 'schueler';
  const standard = f.vorlage === 'standard';
  const tablet = schueler && !standard;
  const typ = CI_FOLIENTYPEN[(standard && CI_STANDARDFOLIEN[f.standard]?.folientyp) || f.folientyp];
  const rahmen = [['Gesamte Folie', 'Grundfarben · Folienhintergrund', 'Ruhiger Hintergrund als Basis']];
  if (typ) rahmen.push(['Hintergrund · rechte obere Ecke', 'Folientyp-Kennung', typ.name]);
  if (!f.vorlage) return [...rahmen, ...freieElemente(schueler && f.schueler_wie_tafel ? f.lehrer : f[ansicht])];
  rahmen.push(['Kopfbereich · oben links', CI_RASTER.kopf.name, 'Fach und Thema']);
  if (tablet && !vorschau) rahmen.push(['Navigation · unten links', 'Notizheft', 'Zugang zum persönlichen Notizheft']);
  if (tablet && f.schritte > 1) rahmen.push(['Kopfbereich · oben rechts', 'Schrittfortschritt · Punkte', 'Position in der Schrittfolge']);
  if (tablet && !vorschau && f.folientyp === 'aufgabe') {
    if (f.inhalt) rahmen.push(['Kopfbereich · oben rechts', 'Aufgaben-Knopf', 'Öffnet den Arbeitsauftrag als Aufgabenbox']);
    rahmen.push(['Kopfbereich · oben rechts', 'Meldehand', 'Hilfe anfordern']);
  }
  if (f.lernfunktion_zeigen && f.lernfunktion) rahmen.push(['Statuszone · oben rechts', 'Lernfunktions-Symbol', 'Didaktische Funktion des Schritts']);
  if (f.leise) rahmen.push(['Statuszone · oben rechts', 'Lautstärke-Symbol', 'Bitte leise arbeiten']);
  if (f.fluestern) rahmen.push(['Statuszone · oben rechts', 'Lautstärke-Symbol', 'Bitte mit Flüsterstimme sprechen']);
  if ((!vorschau || (!tablet && f.minuten > 0)) && !['runden', 'zufall', 'raum', 'ablauf'].includes(f.vorlage)
      && (['aufgabe', 'reflexion'].includes(f.folientyp) || (f.folientyp === 'organisation' && f.minuten > 0))) {
    rahmen.push(['Statuszone · oben rechts, vor der Sozialform', 'Timer', `Arbeitszeit: ${f.minuten || 5} Min.`]);
  }
  if (f.sozialform) rahmen.push(['Statuszone · ganz rechts', 'Sozialform-Piktogramm', CI_SOZIALFORM[f.sozialform]?.name || f.sozialform]);
  const inhalt = standard ? standardAufbau(f, schueler) : tablet ? tabletAufbau(f) : vorlagenAufbau(f);
  const weiter = !vorschau ? [[tablet ? 'Navigation · rechts unter dem Inhalt' : 'Navigation · unten rechts', (!f.freigabe || f.freigabe === 'lehrkraft' ? CI_BUTTONS.weiter_gesperrt : CI_BUTTONS.weiter).name, 'Wechsel zur nächsten Folie']] : [];
  return [...rahmen, ...inhalt, ...weiter, ...freieElemente(f.ebene?.[ansicht])];
}

function standardAufbau(f, schueler) {
  if (f.standard === 'ankuendigung') return vorlagenAufbau({ ...f, vorlage: 'fokus', satz: f.satz ?? f.text });
  if (f.standard === 'sammlung') return schueler ? [
    ['Inhaltsbereich · oben', 'Textfeld', 'Deine Notizen aus der Arbeitsphase'],
    ['Inhaltsbereich · links unter den Notizen', 'Meldeknopf', 'Ich möchte etwas sagen'],
  ] : [
    ['Inhaltsbereich · oberhalb der Sammlung', CI_TEXT.zwischen.name, f.frage || f.titel || 'Was habt ihr herausgefunden?'],
    ['Inhaltsbereich · unter der Leitfrage', 'Ergebnisanzeige · offene Liste', 'Beiträge der Klasse'],
    ['Inhaltsbereich · unter der Liste, links', 'Eingabefeld (kurz)', 'Die Lehrkraft tippt mit'],
    ['Inhaltsbereich · rechts neben der Eingabe', 'Knopf (Aktion)', 'Plus fügt den Beitrag hinzu'],
  ];
  if (f.standard === 'positionierung') return [
    ['Inhaltsbereich · mittig oberhalb der Skala', CI_TEXT.fliess.name, f.frage || f.inhalt || f.titel || 'These'],
    schueler ? ['Inhaltsbereich · unter der These', 'Antwortknöpfe · Skala', 'Fünf Positionen von Zustimmung bis Ablehnung'] : ['Inhaltsbereich · unter der These', 'Ergebnisanzeige · Balkendiagramm', 'Anonyme Verteilung über fünf Antwortstufen'],
  ];
  if (f.standard === 'partner_analog') return [
    ['Inhaltsbereich · links', 'Bild', 'Motiv zur Art der Partnersuche'],
    ['Inhaltsbereich · rechts', 'Sozialform-Piktogramm, Zwischenüberschrift und Fließtext', 'Suchform und Arbeitsanweisung'],
  ];
  const name = STANDARD_FOLIEN.find((s) => s.key === f.standard)?.name || 'Standardfolie';
  return [['Inhaltsbereich · Standardvorlage', name, 'Festes Layout aus „Standardfolien“; Einzelbausteine noch nicht zugeordnet.']];
}