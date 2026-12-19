import React from 'react';

const REGIE = [['tun', 'Was tue ich jetzt?'], ['weiter', 'Woran erkenne ich, dass es weitergehen kann?'], ['vereinfachen', 'Was vereinfache ich, wenn es stockt?']];

export default function FolienRegie({ regie }) {
  if (!regie) return null;
  return <dl aria-label="Regiehinweise für die Lehrkraft" className="grid gap-3 rounded-lg bg-muted/50 p-4 text-sm md:grid-cols-3">
    {REGIE.map(([key, label]) => <div key={key}><dt className="font-semibold">{label}</dt><dd className="mt-1 text-muted-foreground">{regie[key]}</dd></div>)}
  </dl>;
}