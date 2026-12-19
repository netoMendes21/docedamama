import { useId, useLayoutEffect, useRef } from 'react';

const duracaoLinha = 1900;
const intervaloLinhas = 190;

export function TextoLiquido({ inicio: primeiraLinha, destaque, id, tag: Titulo = 'h2' }: {
  inicio: string;
  destaque: string;
  id?: string;
  tag?: 'h1' | 'h2';
}) {
  const filtroId = useId();
  const texto = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const bloco = texto.current;
    if (!bloco || !window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const linhas = bloco.querySelectorAll<HTMLElement>('.texto-liquido-linha');
    const filtros = [...bloco.querySelectorAll('filter')].map((filtro) => ({
      id: filtro.id,
      desfoque: filtro.querySelector('feGaussianBlur'),
      alfa: filtro.querySelector('feColorMatrix'),
    }));
    const desfoqueInicial = Number.parseFloat(getComputedStyle(bloco).fontSize) * .26;
    let inicio: number | undefined;
    let quadro = 0;

    function limparLinhas() {
      linhas.forEach((linha) => {
        linha.style.removeProperty('filter');
        linha.style.removeProperty('opacity');
      });
    }

    const animar = (agora: number) => {
      inicio ??= agora;
      const decorrido = agora - inicio;

      linhas.forEach((linha, indice) => {
        const progresso = Math.max(0, Math.min(1, (decorrido - indice * intervaloLinhas) / duracaoLinha));
        const filtro = filtros[indice];
        const desfoque = desfoqueInicial * (1 - progresso) ** 3.25;
        const definicao = Math.max(0, (progresso - .42) / .58);
        const ganho = 10 - 9 * definicao;
        const limite = -3.2 * (1 - definicao);

        filtro.desfoque?.setAttribute('stdDeviation', String(desfoque));
        filtro.alfa?.setAttribute('values', `1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${ganho} ${limite}`);
        linha.style.filter = progresso < 1 ? `url("#${filtro.id}")` : 'none';
        linha.style.opacity = String(Math.min(1, progresso * 3.8));
      });

      if (decorrido < duracaoLinha + (linhas.length - 1) * intervaloLinhas) {
        quadro = window.requestAnimationFrame(animar);
      } else {
        delete bloco.dataset.revelacao;
        limparLinhas();
      }
    };

    bloco.dataset.revelacao = 'aguardando';
    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting || entrada.intersectionRatio < .35) return;

      observador.disconnect();
      bloco.dataset.revelacao = 'andamento';
      quadro = window.requestAnimationFrame(animar);
    }, { threshold: .35 });
    observador.observe(bloco);

    return () => {
      observador.disconnect();
      window.cancelAnimationFrame(quadro);
      delete bloco.dataset.revelacao;
      limparLinhas();
    };
  }, []);

  return (
    <Titulo className="texto-liquido" id={id} ref={texto}>
      <span className="texto-liquido-linha">{primeiraLinha}</span>{' '}
      <em className="texto-liquido-linha">{destaque}</em>
      <svg className="texto-liquido-filtros" aria-hidden="true" width="0" height="0">
        <defs>
          {[0, 1].map((indice) => (
            <filter id={`${filtroId}-liquido-${indice}`} key={indice} x="-50%" y="-100%" width="200%" height="300%" colorInterpolationFilters="sRGB">
              <feGaussianBlur stdDeviation="0" />
              <feColorMatrix type="matrix" />
            </filter>
          ))}
        </defs>
      </svg>
    </Titulo>
  );
}
