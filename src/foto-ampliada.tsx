import { useEffect, useId, useRef } from 'react';
import type { CSSProperties } from 'react';
import { Icone, WhatsApp } from './componentes';
import { categorias } from './conteudo';
import type { ItemCatalogo } from './conteudo';

export function FotoAmpliada({ itens, indice, selecionar, fechar }: {
  itens: readonly ItemCatalogo[];
  indice: number;
  selecionar: (id: string) => void;
  fechar: () => void;
}) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const tituloId = useId();
  const item = itens[indice];
  const categoria = categorias.find(({ id }) => id === item.categoria);

  useEffect(() => {
    const elemento = dialogo.current;
    if (!elemento) return;

    elemento.showModal();
    return () => elemento.close();
  }, []);

  function navegar(direcao: -1 | 1) {
    const destino = (indice + direcao + itens.length) % itens.length;
    selecionar(itens[destino].id);
  }

  return (
    <dialog
      ref={dialogo}
      className="dialogo"
      style={{ '--cor': categoria?.cor } as CSSProperties}
      aria-labelledby={tituloId}
      onClose={(event) => {
        if (!event.currentTarget.open) fechar();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogo.current?.close();
      }}
      onKeyDown={(event) => {
        if (itens.length < 2) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          navegar(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <div className="dialogo-conteudo">
        <img key={item.id} className="dialogo-foto" {...item.foto} />
        <div className="dialogo-detalhes">
          <p className="dialogo-categoria">{categoria?.nome}</p>
          <h2 id={tituloId}>{item.nome}</h2>
          <p>{item.descricao}</p>
          <WhatsApp produto={item}>Quero um assim</WhatsApp>
          {itens.length > 1 && (
            <div className="dialogo-navegacao" role="group" aria-label="Navegar entre fotos">
              <button type="button" aria-label="Foto anterior" onClick={() => navegar(-1)}><Icone d="M15 5l-7 7 7 7" /></button>
              <button type="button" aria-label="Próxima foto" onClick={() => navegar(1)}><Icone d="M9 5l7 7-7 7" /></button>
              <span className="dialogo-posicao">{indice + 1} de {itens.length}</span>
            </div>
          )}
        </div>
        <button className="dialogo-fechar" type="button" aria-label="Fechar foto" onClick={() => dialogo.current?.close()}><Icone d="M6 6l12 12M18 6L6 18" /></button>
      </div>
    </dialog>
  );
}
