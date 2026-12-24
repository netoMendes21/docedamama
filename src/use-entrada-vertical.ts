import { useLayoutEffect, useRef } from 'react';

/** Quanto a página precisa rolar para um cartão chegar ao lugar (fração da altura da tela). */
const percurso = .55;
/** Rolagem extra, em fração da tela, entre a primeira e a última coluna: os bolos sobem um depois do outro. */
const atrasoDasColunas = .24;
/** Amortecimento em milissegundos: quanto maior, mais devagar o cartão segue a rolagem. */
const suavidade = 240;

/**
 * Faz os filhos do elemento subirem até o seu lugar, acompanhando a rolagem.
 * Os que já estão na tela quando a galeria abre sobem sozinhos, sem esperar a rolagem.
 * O filho fica parado e só o conteúdo dele se move (veja `[data-entrada]` no CSS),
 * então a posição medida é sempre a final.
 */
export function useEntradaVertical<T extends HTMLElement>() {
  const grade = useRef<T>(null);

  useLayoutEffect(() => {
    const elemento = grade.current;
    if (!elemento || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cartoes = ([...elemento.children] as HTMLElement[]).map((cartao) => ({ cartao, progresso: 0, solto: false }));
    let quadro = 0;
    let anterior = 0;

    function medir() {
      const area = elemento!.getBoundingClientRect();
      return cartoes.map(({ cartao }) => {
        const { left, top, bottom } = cartao.getBoundingClientRect();
        return { top, bottom, coluna: (left - area.left) / area.width };
      });
    }

    function atualizar(agora: number) {
      const tela = window.innerHeight;
      const base = Math.min(tela, 1100);
      const passo = 1 - Math.exp(-Math.min(agora - anterior, 250) / suavidade);
      const medidas = medir();
      let emMovimento = false;
      anterior = agora;

      cartoes.forEach((item, indice) => {
        const { top, coluna } = medidas[indice];
        const inicio = tela - coluna * atrasoDasColunas * base;
        const alvo = item.solto ? 1 : Math.max(0, Math.min(1, (inicio - top) / (percurso * base)));

        if (Math.abs(alvo - item.progresso) < .001) item.progresso = alvo;
        else {
          item.progresso += (alvo - item.progresso) * passo;
          emMovimento = true;
        }

        if (item.progresso === 1) delete item.cartao.dataset.entrada;
        else {
          const visivel = Math.max(0, item.progresso);
          item.cartao.dataset.entrada = '';
          item.cartao.style.setProperty('--falta', String((1 - visivel) ** 2));
          item.cartao.style.setProperty('--aparece', String(Math.min(1, visivel * 2)));
        }
      });

      quadro = emMovimento ? window.requestAnimationFrame(atualizar) : 0;
    }

    function agendar() {
      if (quadro) return;
      anterior = performance.now();
      quadro = window.requestAnimationFrame(atualizar);
    }

    medir().forEach(({ top, bottom, coluna }, indice) => {
      if (bottom < 0) cartoes[indice].progresso = 1;
      else if (top < window.innerHeight) {
        cartoes[indice].solto = true;
        cartoes[indice].progresso = -coluna;
      }
    });

    anterior = performance.now();
    atualizar(anterior);
    window.addEventListener('scroll', agendar, { passive: true });
    window.addEventListener('resize', agendar);
    return () => {
      window.cancelAnimationFrame(quadro);
      window.removeEventListener('scroll', agendar);
      window.removeEventListener('resize', agendar);
      cartoes.forEach(({ cartao }) => delete cartao.dataset.entrada);
    };
  }, []);

  return grade;
}
