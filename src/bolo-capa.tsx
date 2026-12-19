import { useEffect, useRef, useState } from 'react';
import posterBolo from '../assets/hero-bolo-cerejas-motion.png';
import type { iniciarCenaBolo } from './cena-bolo-capa';

export function BoloCapa() {
  const poster = useRef<HTMLImageElement>(null);
  const tela = useRef<HTMLCanvasElement>(null);
  const [pronto, definirPronto] = useState(false);

  useEffect(() => {
    const imagem = poster.current;
    const canvas = tela.current;
    if (!imagem || !canvas) return;

    const preferencia = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cena: ReturnType<typeof iniciarCenaBolo> | null = null;
    let versao = 0;

    function liberarCena() {
      versao++;
      cena?.descartar();
      cena = null;
    }

    const configurarCena = async () => {
      liberarCena();
      definirPronto(false);
      if (preferencia.matches) return;

      const atual = versao;
      try {
        await imagem.decode().catch(() => {});
        if (atual !== versao) return;
        const modulo = await import('./cena-bolo-capa');
        if (atual !== versao) return;
        cena = modulo.iniciarCenaBolo(canvas, imagem);
        definirPronto(true);
      } catch {
        if (atual === versao) definirPronto(false);
      }
    };

    function aoPerderContexto(evento: Event) {
      evento.preventDefault();
      liberarCena();
      definirPronto(false);
    }

    void configurarCena();
    preferencia.addEventListener('change', configurarCena);
    canvas.addEventListener('webglcontextlost', aoPerderContexto);
    canvas.addEventListener('webglcontextrestored', configurarCena);
    return () => {
      liberarCena();
      preferencia.removeEventListener('change', configurarCena);
      canvas.removeEventListener('webglcontextlost', aoPerderContexto);
      canvas.removeEventListener('webglcontextrestored', configurarCena);
    };
  }, []);

  return (
    <div className="mama-bolo-palco" data-cena={pronto || undefined}>
      <img
        className="mama-bolo-poster"
        ref={poster}
        src={posterBolo}
        alt="Bolo vintage de cobertura marfim, com guirlandas de glacê, detalhes rosa e cerejas"
        width={1254}
        height={1254}
        fetchPriority="high"
      />
      <canvas className="mama-bolo-tela" ref={tela} aria-hidden="true" />
    </div>
  );
}
