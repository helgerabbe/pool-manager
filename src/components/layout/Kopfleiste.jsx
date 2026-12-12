import React from 'react';
import { createPortal } from 'react-dom';

export const KOPFLEISTE_ID = 'kopfleiste-seite';

/**
 * Inhalt einer Seite in der einen Kopfleiste (Konzept „Benutzeroberfläche“): Die Seite legt hier ihren Pfad,
 * ihre Schubladen-Knöpfe und Aktionen ab; AppLayout zeigt sie neben dem App-Symbol. Ohne Inhalt zeigt die
 * Kopfleiste den Namen des Bereichs.
 */
export default function Kopfleiste({ children }) {
  const [ziel, setZiel] = React.useState(null);
  React.useEffect(() => { setZiel(document.getElementById(KOPFLEISTE_ID)); }, []);
  return ziel ? createPortal(children, ziel) : null;
}
