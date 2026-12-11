import { UNTERKATEGORIEN, folienAusRezept } from '@/lib/bausteinKatalog';
const fehl = UNTERKATEGORIEN.flatMap((x) => x.folien.filter((r) => folienAusRezept([r]).length === 0).map((r) => `${x.kategorie}.${x.schluessel}:${r}`));
console.error('FEHLENDE REZEPTE', JSON.stringify(fehl));
console.log(JSON.stringify(UNTERKATEGORIEN));
