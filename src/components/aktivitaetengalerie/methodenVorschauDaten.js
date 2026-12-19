const nummer = /(?:^|\s)(\d{1,2})[.)]\s+(?=[\p{Lu}„])/gu;
const saeubere = (s = '') => s.trim().replace(/^\s*(?:[-•]|\d+[.)])\s+/, '');
const saetze = (s = '') => s.trim().split(/(?<=[.!?])\s+(?=[\p{Lu}„])/u).filter(Boolean);

export function ablaufKurz(m) {
  if (m.name === 'Brain Dump') return ['Thema nennen, Unterlagen schließen', 'Vorwissen allein aus dem Kopf notieren', 'Zu zweit oder mit Unterlagen abgleichen und ergänzen', 'Wichtige Erkenntnisse im Plenum sichern'];
  if (m.name === 'Brainstorming / Mindmap') return ['Leitfrage setzen, Bewertungen zurückstellen', 'Eigene Ideen sammeln', 'Ideen zu zweit klären', 'Verwandte Ideen zu Ästen ordnen', 'Einen Ast begründet auswählen'];
  const text = (m.ablauf || '').trim();
  const teile = text.replace(nummer, '\n$1. ').split(/\n+/).filter((s) => s.trim());
  const schritte = teile.length > 1 ? teile : saetze(text);
  return schritte.map(saeubere).filter(Boolean).map((s) => {
    const titel = s.match(/^([^:]{3,90}):\s+\S/u)?.[1];
    return titel || saetze(s)[0] || s;
  });
}

export function zweckKurz(m) {
  if (m.name === 'Brain Dump') return 'Vorwissen aus dem Kopf abrufen und merken, was noch fehlt. Es geht um bereits Gelerntes, nicht um neue Ideen.';
  if (m.name === 'Brainstorming / Mindmap') return 'Viele Ideen sammeln, ohne sie sofort zu bewerten, und Zusammenhänge in einer Mindmap sichtbar machen.';
  return saetze(m.kurzbeschreibung || m.zweck_lernziele)[0] || '';
}

export function vorschauFragen(text = '') {
  const normalisiert = text.replace(nummer, '\n\n$1. ')
    .replace(/\?[^\S\n]+(?=(?:→|Option(?:en)?\b|Ja:|Nein:))/gu, '?\n')
    .replace(/[^\S\n]+(?=→\s*(?:Option|Ja:|Nein:|Festgelegte))/gu, '\n')
    .replace(/([^\s→])[^\S\n]+(?=Nein:\s)/gu, '$1\n');
  const fragen = [];
  for (const block of normalisiert.trim().split(/\n\s*\n/)) {
    let frage;
    for (const roh of block.split('\n').map(saeubere).filter(Boolean)) {
      const fest = roh.match(/^(?:→\s*)?(Festgelegte[^:]*):\s*(.+)$/i);
      if (frage && fest) { frage.fest = fest[2]; continue; }
      const option = roh.match(/^(?:→\s*|Option(?:en)?\s*:?\s*|(?=(?:Ja|Nein):))(.+)$/i);
      if (frage && option) {
        const inhalt = option[1].replace(/^Option(?:en)?\s*:\s*/i, '').replace(/^Option\s+[A-Z]\s*:\s*/, '').replace(/^Option\s+[A-Z]\s*\((.+?)\):\s*/, '$1: ');
        const [label, ...rest] = inhalt.split(/:\s+/);
        frage.optionen.push({ label, folge: rest.join(': ') });
        continue;
      }
      const zeilen = roh.split(/(?<=\?)\s+(?=(?:Wie|Was|Wer|Wann|Wo|Womit|Welche\w*|Soll\w*|Möchtest|Arbeitet|Ist|Sind|Gibt)\b)/u);
      for (const zeile of zeilen) {
        const ende = zeile.indexOf('?');
        const titel = ende < 0 ? zeile : zeile.slice(0, ende + 1);
        frage = { titel, hinweis: ende < 0 ? '' : zeile.slice(ende + 1).trim(), optionen: [] };
        fragen.push(frage);
      }
    }
  }
  return fragen;
}