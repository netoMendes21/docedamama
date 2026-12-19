import { useLayoutEffect, useRef } from 'react';

export function useAparicaoDosCards(itens: readonly { id: string }[]) {
  const galeria = useRef<HTMLDivElement>(null);
  const vistos = useRef(new Set<string>());

  useLayoutEffect(() => {
    const elemento = galeria.current;
    if (!elemento || !window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = elemento.querySelectorAll<HTMLElement>('[data-card-id]');
    const observador = new IntersectionObserver((entradas) => {
      let ordem = 0;
      for (const entrada of entradas) {
        const card = entrada.target as HTMLElement;
        const id = card.dataset.cardId;
        if (entrada.intersectionRatio < .12 || !id) continue;

        vistos.current.add(id);
        card.style.setProperty('--espera-card', `${Math.min(ordem++, 4) * 55}ms`);
        card.dataset.entrada = 'visivel';
        observador.unobserve(card);
      }
    }, { threshold: .12 });

    cards.forEach((card) => {
      if (vistos.current.has(card.dataset.cardId ?? '')) return;

      card.dataset.entrada = 'aguardando';
      observador.observe(card);
    });

    return () => {
      observador.disconnect();
      cards.forEach((card) => {
        if (card.dataset.entrada === 'aguardando') delete card.dataset.entrada;
      });
    };
  }, [itens]);

  return galeria;
}
