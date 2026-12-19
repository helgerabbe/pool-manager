import React, { useId } from 'react';

const BILD = 'https://base44.app/api/apps/69cb7e99726da2a1d81bee50/files/mp/public/69cb7e99726da2a1d81bee50/69dfd13d6ce8fdfa666da47448f5ee49_sozialformen-vorlage.png';
const AUSSCHNITTE = {
  einzel: '45 50 155 175', partner: '270 50 215 175', gruppe: '530 50 220 175',
  praesentation: '800 50 195 175', plenum: '68 324 256 169', klasse: '376 324 272 184',
  lehrervortrag: '711 328 230 180',
};

/** Schneidet das Originalmotiv aus und macht den weißen Hintergrund transparent. */
export default function SozialPiktogramm({ motiv, className, style }) {
  const filter = useId().replace(/:/g, '');
  return <svg viewBox={AUSSCHNITTE[motiv]} className={className} style={style} aria-hidden="true" focusable="false" overflow="hidden">
    <defs><filter id={filter} colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.333 -0.334 -0.333 0 1" result="kontur" />
      <feFlood floodColor="currentColor" />
      <feComposite in2="kontur" operator="in" />
    </filter></defs>
    <image href={BILD} width="1024" height="590" preserveAspectRatio="none" filter={`url(#${filter})`} />
  </svg>;
}

export const sozialPiktogramm = (motiv) => function KatalogPiktogramm({ className, style }) {
  return <SozialPiktogramm motiv={motiv} className={className} style={style} />;
};