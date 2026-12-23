import { useLayoutEffect, useRef } from 'react';

/** Quanto a página precisa rolar para um cartão chegar ao lugar (fração da altura da tela). */
const percurso = .62;
/** Rolagem extra, em fração da tela, para os cartões das pontas: chegam depois dos do meio. */
const atrasoDasPontas = .12;
/** Amortecimento em milissegundos: quanto maior, mais devagar o cartão segue a rolagem. */
const suavidade = 220;

/**
 * Faz os filhos do elemento deslizarem das laterais até o seu lugar, acompanhando a rolagem.
 * O filho fica parado e só o conteúdo dele se move (veja `[data-entrada]` no CSS),
 * então a posição medida é sempre a final.
 */
export function useEntradaLateral<T extends HTMLElement>() {
  const grade = useRef<T>(null);

  useLayoutEffect(() => {
    const elemento = grade.current;
    if (!elemento || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cartoes = ([...elemento.children] as HTMLElement[]).map((cartao) => ({ cartao, progresso: -1 }));
    let quadro = 0;
    let anterior = 0;

    function atualizar(agora: number) {
      const tela = window.innerHeight;
      const base = Math.min(tela, 1100);
      const area = elemento!.getBoundingClientRect();
      const passo = 1 - Math.exp(-Math.min(agora - anterior, 250) / suavidade);
      const medidas = cartoes.map(({ cartao }) => cartao.getBoundingClientRect());
      let emMovimento = false;
      anterior = agora;

      cartoes.forEach((item, indice) => {
        const { left, width, top } = medidas[indice];
        const desvio = (left + width / 2 - area.left - area.width / 2) / (area.width / 2);
        // Cartões de largura inteira, no celular, alternam o lado.
        const lado = Math.abs(desvio) < .02 ? (indice === 0 ? -1 : 1) : Math.sign(desvio);
        const inicio = tela - Math.abs(desvio) * atrasoDasPontas * base;
        const alvo = Math.max(0, Math.min(1, (inicio - top) / (percurso * base)));

        // Na primeira medida o cartão já nasce no ponto certo da rolagem.
        if (item.progresso < 0 || Math.abs(alvo - item.progresso) < .001) item.progresso = alvo;
        else {
          item.progresso += (alvo - item.progresso) * passo;
          emMovimento = true;
        }

        if (item.progresso === 1) delete item.cartao.dataset.entrada;
        else {
          item.cartao.dataset.entrada = '';
          item.cartao.style.setProperty('--falta', String(lado * (1 - item.progresso) ** 2));
          item.cartao.style.setProperty('--aparece', String(Math.min(1, item.progresso * 2.5)));
        }
      });

      quadro = emMovimento ? window.requestAnimationFrame(atualizar) : 0;
    }

    function agendar() {
      if (quadro) return;
      anterior = performance.now();
      quadro = window.requestAnimationFrame(atualizar);
    }

    atualizar(performance.now());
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
