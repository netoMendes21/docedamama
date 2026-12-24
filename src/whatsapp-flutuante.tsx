import { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router';
import { rotas } from './caminhos';
import { WhatsApp } from './componentes';
import { categorias } from './conteudo';

/** Atalho de contato na lista do catálogo, para quem não achou o que queria. Sai quando o rodapé, que tem o número, aparece. */
export function WhatsAppFlutuante() {
  const [noRodape, setNoRodape] = useState(false);
  const { pathname } = useLocation();
  const [parametros] = useSearchParams();

  useEffect(() => {
    const rodape = document.querySelector('.rodape');
    if (!rodape || !window.IntersectionObserver) return;

    const observador = new IntersectionObserver(([entrada]) => setNoRodape(entrada.isIntersecting));
    observador.observe(rodape);
    return () => observador.disconnect();
  }, []);

  if (pathname.replace(/\/$/, '') !== rotas.catalogo) return null;

  // Aqui ainda não há um modelo escolhido, então a mensagem conta o que a pessoa estava olhando.
  const categoria = categorias.find(({ id }) => id === parametros.get('categoria'))?.nome;
  const busca = parametros.get('busca')?.trim();
  const mensagem = [
    'Olá! Vim pelo catálogo e queria ajuda para escolher.',
    categoria && `Estava vendo: *${categoria}*`,
    busca && `Procurei por: *${busca}*`,
  ].filter(Boolean).join('\n');

  return <div className="flutuante" hidden={noRodape}><WhatsApp verde mensagem={mensagem} className="flutuante-botao vidro" /></div>;
}
