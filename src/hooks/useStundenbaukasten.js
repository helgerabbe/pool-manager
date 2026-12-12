import React from 'react';
import { base44 } from '@/api/base44Client';
import { ueberfuehren, normalisieren } from '@/lib/stundenbaukasten';

/** Lädt eine Stunde, überführt sie beim ersten Öffnen ins neue Modell (inkl. Phasen-Container) und speichert jede Änderung. */
export default function useStundenbaukasten(id) {
  const [stunde, setStunde] = React.useState(null);
  const [einheitTitel, setEinheitTitel] = React.useState('');
  const ref = React.useRef(null);

  React.useEffect(() => {
    // Wechsel zu einer anderen Stunde (Stundenauswahl): alten Stand sofort verwerfen, damit nichts in die falsche Stunde geschrieben wird.
    ref.current = null; setStunde(null); setEinheitTitel('');
    (async () => {
      const s = await base44.entities.Unterrichtsstunde.get(id);
      if (s.stundenbau?.version !== 2) s.stundenbau = ueberfuehren(s);
      if (s.stundenbau?.version !== 2 || !Array.isArray(s.stundenbau.phasenfolge) || s.stundenbau.bausteine?.some((b) => !b.phase_id || b.typ)) {
        // b.typ = alter Bausteintyp (bis 2026-12-10); normalisieren() übersetzt ihn in eine Kategorie.
        s.stundenbau = normalisieren(s.stundenbau);
        await base44.entities.Unterrichtsstunde.update(s.id, { stundenbau: s.stundenbau });
      }
      ref.current = s.stundenbau;
      setStunde(s);
      if (s.unterrichtseinheit_id) setEinheitTitel((await base44.entities.Unterrichtseinheit.get(s.unterrichtseinheit_id))?.titel || '');
    })();
  }, [id]);

  // patch: Objekt oder Funktion (aktueller Baukasten) => Objekt. Die Funktion rechnet immer mit dem neuesten Stand,
  // damit nacheinander laufende Änderungen (z. B. „Alles ausarbeiten“) sich nicht gegenseitig überschreiben.
  const aendern = React.useCallback(async (patchOderFn) => {
    if (!ref.current) return;
    const patch = typeof patchOderFn === 'function' ? patchOderFn(ref.current) : patchOderFn;
    const roh = { ...ref.current, ...patch };
    // Bausteine oder Phasen geändert: Container-Zuordnung und flache Reihenfolge stimmig halten.
    const neu = patch.bausteine || patch.phasenfolge ? normalisieren(roh) : roh;
    ref.current = neu;
    setStunde((s) => ({ ...s, stundenbau: neu }));
    await base44.entities.Unterrichtsstunde.update(id, { stundenbau: neu });
  }, [id]);

  // Felder der Stunde selbst (z. B. arbeitstitel, wenn der Assistent die Stunde benennt).
  const stundeSetzen = React.useCallback(async (felder) => {
    setStunde((s) => ({ ...s, ...felder }));
    await base44.entities.Unterrichtsstunde.update(id, felder);
  }, [id]);

  return { stunde, bk: stunde?.stundenbau, einheitTitel, aendern, stundeSetzen };
}