import React from 'react';
import { base44 } from '@/api/base44Client';

export default function usePlacematLive(id, rolle, code, nr) {
  const ref = React.useRef(null);
  const [stand, setStand] = React.useState(null);
  const [fehler, setFehler] = React.useState('');
  const [wartet, setWartet] = React.useState(false);
  React.useEffect(() => {
    if (!id || (rolle === 'schueler' && !code)) return undefined;
    setStand(null); setFehler(''); setWartet(false);
    const raum = base44.actors.PlacematRaum(id).connect();
    ref.current = raum;
    const verbinden = () => raum.send({ type: 'verbinden', rolle, code });
    const sub = raum.subscribe((msg) => {
      if (msg.type === 'stand') { setStand(msg); setFehler(''); setWartet(false); }
      if (msg.type === 'fehler') { setFehler(msg.text); setWartet(false); }
      if (msg.type === 'neu_verbinden') verbinden();
    });
    return () => { ref.current = null; sub.unsubscribe(); raum.close(); };
  }, [id, rolle, code]);
  React.useEffect(() => { ref.current?.send({ type: 'aktualisieren' }); }, [nr]);
  const senden = (type, daten) => {
    if (!ref.current || wartet) return;
    setWartet(true); setFehler('');
    ref.current.send({ type, ...daten, key: stand?.key, phase: stand?.phase });
  };
  return { stand, fehler, wartet, senden };
}