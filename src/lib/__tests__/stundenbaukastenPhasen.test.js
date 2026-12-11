import { describe, it, expect } from 'vitest';
import { normalisieren, einfuegen, bausteinTyp, methodenFarben, neuerBaustein } from '@/lib/stundenbaukasten';

const b = (id, daten = {}) => ({ ...neuerBaustein('inhalt', daten), id });

describe('Arbeitsfläche: Phasen-Container', () => {
  it('legt aus alten Phasen-Überschriften Container an und ordnet Bausteine zu', () => {
    const bk = normalisieren({ bausteine: [b('a', { phase: 'Einstieg' }), b('b'), b('c', { phase: 'Sicherung' })] });
    expect(bk.phasenfolge.map((p) => p.name)).toEqual(['Einstieg', 'Sicherung']);
    expect(bk.bausteine.map((x) => x.phase_id)).toEqual([bk.phasenfolge[0].id, bk.phasenfolge[0].id, bk.phasenfolge[1].id]);
  });

  it('legt ohne Bausteine eine leere Phase an und erhält leere Phasen', () => {
    const bk = normalisieren({ bausteine: [] });
    expect(bk.phasenfolge).toHaveLength(1);
    const mitLeer = normalisieren({ ...bk, phasenfolge: [...bk.phasenfolge, { id: 'x', name: 'Übung' }] });
    expect(mitLeer.phasenfolge.map((p) => p.id)).toContain('x');
  });

  it('sortiert die flache Liste nach der Phasenfolge', () => {
    const bk = normalisieren({ phasenfolge: [{ id: 'p1', name: 'A' }, { id: 'p2', name: 'B' }], bausteine: [b('y', { phase_id: 'p2' }), b('x', { phase_id: 'p1' })] });
    expect(bk.bausteine.map((x) => x.id)).toEqual(['x', 'y']);
  });

  it('legt den Abschluss einer geteilten Methode ans Ende und verbindet beide Teile', () => {
    const bk = normalisieren({ phasenfolge: [{ id: 'p1', name: 'Einstieg' }], bausteine: [] });
    const teil1 = { ...neuerBaustein('methode', { titel: 'Provokante These', methode: 'Provokante These' }), id: 'm1' };
    const teil2 = { ...teil1, id: 'm2', titel: 'Provokante These – Abschluss' };
    const { patch, meldung } = einfuegen(bk, [teil1, teil2], 'p1');
    expect(patch.phasenfolge.map((p) => p.name)).toEqual(['Einstieg', 'Abschluss']);
    expect(patch.bausteine[0].methode_gruppe).toBe(patch.bausteine[1].methode_gruppe);
    expect(meldung).toMatch(/Abschluss/);
    const farben = methodenFarben(patch.bausteine);
    expect(farben.m1).toBe(farben.m2);
  });

  it('leitet die Kategorie ab (alte Typen werden übersetzt)', () => {
    expect(bausteinTyp(b('l'))).toBe('frei');
    expect(bausteinTyp({ ...b('u'), art: 'uebung' })).toBe('arbeiten');
    expect(bausteinTyp(b('z', { folien: [{ folientyp: 'inhalt' }] }))).toBe('zeigen');
    expect(bausteinTyp(b('k', { folien: [{ standard: 'abstimmung' }] }))).toBe('live');
    expect(bausteinTyp(b('g', { typ: 'gespraech' }))).toBe('gespraech');
    expect(bausteinTyp(b('r', { typ: 'regie' }))).toBe('organisieren');
    expect(bausteinTyp(b('n', { kategorie: 'spielen' }))).toBe('spielen');
    const n = normalisieren({ bausteine: [b('x', { typ: 'praesentieren' })] });
    expect(n.bausteine[0].typ).toBeUndefined();
    expect(n.bausteine[0].kategorie).toBe('vorstellen');
  });
});
