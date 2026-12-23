import type { ReactNode } from 'react';

/** Contorno da moldura da logo, centralizado em 0,0. */
const contorno =
  'M0-100C6-90 18-85 32-85C50-85 61-75 61-61C75-61 85-50 85-32C85-18 90-6 100 0' +
  'C90 6 85 18 85 32C85 50 75 61 61 61C61 75 50 85 32 85C18 85 6 90 0 100' +
  'C-6 90-18 85-32 85C-50 85-61 75-61 61C-75 61-85 50-85 32C-85 18-90 6-100 0' +
  'C-90-6-85-18-85-32C-85-50-75-61-61-61C-61-75-50-85-32-85C-18-85-6-90 0-100Z';

/** Fotos dentro da moldura chocolate com pesponto e filete rosa, como na logo. */
export function Moldura({ children }: { children: ReactNode }) {
  return (
    <div className="moldura">
      <svg viewBox="-100 -100 200 200" aria-hidden="true">
        <path className="moldura-borda" d={contorno} />
        <path className="moldura-pesponto" d={contorno} transform="scale(.945)" />
        <path className="moldura-filete" d={contorno} transform="scale(.895)" />
      </svg>
      <div className="moldura-fotos">{children}</div>
    </div>
  );
}
