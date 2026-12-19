import React from 'react';
import { CI_GRUND, CI_SOZIALFORM } from '@/lib/folienCI';
import { SYMBOL } from '@/lib/folienSymbole';

/** Sozialform als Szenen-Piktogramm, optional mit Namen darunter. */
export default function SozialSymbol({ form, gross, kopf, mitName }) {
  const schluessel = CI_SOZIALFORM[form]?.symbol ?? form;
  const { icon: Icon, label } = SYMBOL[schluessel] || SYMBOL.einzel;
  return (
    <div className="flex shrink-0 flex-col items-center gap-2" role={mitName ? undefined : 'img'} aria-label={mitName ? undefined : label} title={mitName ? undefined : label}>
      <Icon className={gross ? 'h-24 w-32' : kopf ? 'h-14 w-[4.5rem]' : 'h-12 w-16'} style={{ color: CI_GRUND.text }} />
      {mitName && <span className="text-base text-muted-foreground">{label}</span>}
    </div>
  );
}