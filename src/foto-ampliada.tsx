import { useEffect, useId, useRef } from 'react';
import { WhatsApp } from './componentes';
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
      className="catalogo-dialogo"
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
        <button className="dialogo-fechar" type="button" aria-label="Fechar foto" onClick={() => dialogo.current?.close()}>×</button>
        <img className="dialogo-foto" {...item.foto} />
        <div className="dialogo-detalhes">
          <h2 id={tituloId}>{item.nome}</h2>
          {itens.length > 1 && (
            <div className="dialogo-navegacao" role="group" aria-label="Navegar entre fotos">
              <button type="button" aria-label="Foto anterior" onClick={() => navegar(-1)}>
                <span className="seta anterior" aria-hidden="true" />
              </button>
              <button type="button" aria-label="Próxima foto" onClick={() => navegar(1)}>
                <span className="seta" aria-hidden="true" />
              </button>
            </div>
          )}
          <WhatsApp produto={item.nome}>Consultar pelo WhatsApp</WhatsApp>
        </div>
      </div>
    </dialog>
  );
}
