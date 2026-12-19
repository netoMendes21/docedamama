import { useEffect, useState } from 'react';
import boneca from '../assets/maysinha.png';
import { WhatsApp } from './componentes';

const duracaoCiclo = 60_000;
const intervaloEntreFalas = 3200;

const falas = [
  { texto: 'Olá, eu sou a maysinha', duracao: intervaloEntreFalas },
  { texto: 'tudo aqui é feito com amor', duracao: intervaloEntreFalas },
  { texto: 'Qual será o seu pedido?', duracao: duracaoCiclo - 2 * intervaloEntreFalas },
] as const;

export function Maysinha() {
  const [etapa, setEtapa] = useState<number | 'pausa' | null>(null);
  const fala = typeof etapa === 'number' ? falas[etapa] : null;

  useEffect(() => {
    if (etapa === null) return;

    const emPausa = etapa === 'pausa';
    const duracao = emPausa ? duracaoCiclo : falas[etapa].duracao;
    const proxima = emPausa ? 0 : (etapa + 1) % falas.length;
    const timer = window.setTimeout(() => setEtapa(proxima), duracao);
    return () => window.clearTimeout(timer);
  }, [etapa]);

  return (
    <aside className="maysinha-widget" aria-label="Maysinha e WhatsApp">
      <div className="maysinha-apresentacao">
        <p id="maysinha-fala" className={fala ? 'maysinha-balao' : 'sr-only'} role="status">
          {fala && <span key={fala.texto}>{fala.texto}</span>}
        </p>
        <button
          className="maysinha-botao"
          type="button"
          aria-controls="maysinha-fala"
          aria-expanded={fala !== null}
          aria-label={fala ? 'Fechar apresentação da Maysinha' : 'Rever apresentação da Maysinha'}
          onClick={() => setEtapa(fala ? 'pausa' : 0)}
        >
          <img src={boneca} width={1205} height={1305} alt="" decoding="async" fetchPriority="low" onLoad={() => setEtapa(0)} />
        </button>
      </div>
      <WhatsApp className="whatsapp-flutuante" />
    </aside>
  );
}
