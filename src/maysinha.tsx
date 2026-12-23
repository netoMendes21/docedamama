import { useEffect, useState } from 'react';
import boneca from '../assets/maysinha.webp';
import { WhatsApp } from './componentes';

const duracaoFala = 3600;
const falas = ['Olá, eu sou a Maysinha!', 'Tudo aqui é feito com amor', 'Qual será o seu pedido?'] as const;

export function Maysinha() {
  const [etapa, setEtapa] = useState<number | null>(null);
  const [rodapeVisivel, setRodapeVisivel] = useState(false);
  const fala = etapa === null ? null : falas[etapa];

  useEffect(() => {
    if (etapa === null) return;

    const timer = window.setTimeout(() => setEtapa(etapa + 1 < falas.length ? etapa + 1 : null), duracaoFala);
    return () => window.clearTimeout(timer);
  }, [etapa]);

  // No rodapé a Maysinha já aparece grande, com o mesmo botão de contato.
  useEffect(() => {
    const rodape = document.getElementById('contato');
    if (!rodape || !window.IntersectionObserver) return;

    const observador = new IntersectionObserver(([entrada]) => setRodapeVisivel(entrada.isIntersecting), { threshold: .2 });
    observador.observe(rodape);
    return () => observador.disconnect();
  }, []);

  return (
    <aside className="maysinha" aria-label="Maysinha e WhatsApp" hidden={rodapeVisivel}>
      <div className="maysinha-apresentacao">
        <p id="maysinha-fala" className={fala ? 'maysinha-balao' : 'sr-only'} role="status">{fala}</p>
        <button
          className="maysinha-botao"
          type="button"
          aria-controls="maysinha-fala"
          aria-expanded={fala !== null}
          aria-label={fala ? 'Fechar apresentação da Maysinha' : 'Rever apresentação da Maysinha'}
          onClick={() => setEtapa(fala ? null : 0)}
        >
          <img src={boneca} width={702} height={760} alt="" decoding="async" fetchPriority="low" onLoad={() => setEtapa(0)} />
        </button>
      </div>
      <WhatsApp className="whatsapp-flutuante" />
    </aside>
  );
}
