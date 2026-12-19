import { useState } from 'react';
import { Foto } from './componentes';
import { itensCatalogo } from './conteudo';
import { FotoAmpliada } from './foto-ampliada';
import { useAparicaoDosCards } from './use-aparicao-dos-cards';

const destaques = itensCatalogo
  .filter(({ destaque }) => destaque !== undefined)
  .sort((a, b) => (a.destaque ?? 0) - (b.destaque ?? 0));
const bolosPorLinha = 3;
const linhas = Array.from({ length: Math.ceil(destaques.length / bolosPorLinha) }, (_, indice) => {
  const inicio = indice * bolosPorLinha;
  return destaques.slice(inicio, inicio + bolosPorLinha);
});

export function BolosEmDestaque() {
  const [ativo, setAtivo] = useState(0);
  const [idFoto, setIdFoto] = useState<string | null>(null);
  const trilha = useAparicaoDosCards(destaques);
  const indiceFoto = destaques.findIndex(({ id }) => id === idFoto);

  function acompanharRolagem(elemento: HTMLDivElement) {
    if (elemento.scrollWidth <= elemento.clientWidth + 1) return;

    const segundo = elemento.querySelectorAll<HTMLElement>('.destaque-bolo')[1];
    if (!segundo?.offsetLeft) return;

    const indice = Math.round(elemento.scrollLeft / segundo.offsetLeft);
    setAtivo(Math.max(0, Math.min(destaques.length - 1, indice)));
  }

  function navegar(direcao: -1 | 1) {
    const elemento = trilha.current;
    const destino = elemento?.querySelectorAll<HTMLElement>('.destaque-bolo')[ativo + direcao];
    if (elemento && destino) elemento.scrollTo({ left: destino.offsetLeft });
  }

  return (
    <>
      <div className="destaques-trilha" ref={trilha} onScroll={(event) => acompanharRolagem(event.currentTarget)}>
        {linhas.map((linha, indiceLinha) => (
          <div className="destaques-linha" key={linha[0].id}>
            {linha.map(({ id, nome, descricao, foto }, indiceNaLinha) => {
              const indice = indiceLinha * bolosPorLinha + indiceNaLinha;
              const aberto = ativo === indice;

              return (
                <article
                  className="destaque-bolo"
                  data-aberto={aberto}
                  data-card-id={id}
                  key={id}
                  onPointerEnter={(event) => {
                    if (event.pointerType === 'mouse') setAtivo(indice);
                  }}
                >
                  <Foto {...foto} />
                  <button
                    className="destaque-selecionar"
                    type="button"
                    aria-label={`Ampliar foto de ${nome}`}
                    aria-haspopup="dialog"
                    onClick={() => {
                      setAtivo(indice);
                      setIdFoto(id);
                    }}
                    onFocus={(event) => {
                      if (event.currentTarget.matches(':focus-visible')) setAtivo(indice);
                    }}
                  />
                  <div className="destaque-texto">
                    <h3>{nome}</h3>
                    <div className="destaque-detalhes" inert={!aberto}>
                      <div>
                        <p>{descricao}</p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ))}
      </div>
      {destaques.length > 1 && (
        <div className="destaques-navegacao" role="group" aria-label="Navegar entre bolos em destaque">
          <button type="button" aria-label="Bolo anterior" disabled={ativo === 0} onClick={() => navegar(-1)}>
            <span className="seta anterior" aria-hidden="true" />
          </button>
          <button type="button" aria-label="Próximo bolo" disabled={ativo === destaques.length - 1} onClick={() => navegar(1)}>
            <span className="seta" aria-hidden="true" />
          </button>
        </div>
      )}
      {indiceFoto >= 0 && (
        <FotoAmpliada itens={destaques} indice={indiceFoto} selecionar={setIdFoto} fechar={() => setIdFoto(null)} />
      )}
    </>
  );
}
