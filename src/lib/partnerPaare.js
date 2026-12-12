// Partner finden (Etappe 7): aus den Meldungen der Schüler die Paare bilden.
// Meldung 'partner': { mit: 'Name' } oder { allein: true }. Ein Paar entsteht erst, wenn beide sich gegenseitig eintragen.
import { neuesteJe } from '@/components/aktivitaetengalerie/foliensatz/live/Kanal';

export function partnerPaare(meldungen, teilnehmer = []) {
  const je = neuesteJe(meldungen, 'partner');
  const gruppen = [];
  const vergeben = new Set();
  Object.entries(je).forEach(([wer, d]) => {
    if (vergeben.has(wer)) return;
    if (d?.allein) { gruppen.push({ art: 'allein', namen: [wer] }); vergeben.add(wer); return; }
    const mit = d?.mit;
    if (mit && !vergeben.has(mit) && je[mit]?.mit === wer) {
      gruppen.push({ art: 'paar', namen: [wer, mit] });
      vergeben.add(wer); vergeben.add(mit);
    }
  });
  const ohne = [...new Set([...teilnehmer, ...Object.keys(je)])].filter((n) => !vergeben.has(n));
  return { gruppen, ohne, je };
}

/** Paarnummer eines Schülers (1, 2 …) oder null. Allein-Wünsche zählen nicht mit. */
export function paarNummer(gruppen, name) {
  let nr = 0;
  for (const g of gruppen) {
    if (g.art === 'allein') continue;
    nr += 1;
    if (g.namen.includes(name)) return nr;
  }
  return null;
}
