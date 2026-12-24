import { Link } from 'react-router';
import { rotas } from './caminhos';
import { Foto, Icone } from './componentes';
import { categorias, itensCatalogo } from './conteudo';

const ocasioes = categorias.flatMap((categoria) => {
  const itens = itensCatalogo.filter((item) => item.categoria === categoria.id);
  const capa = itens.find(({ id }) => id === categoria.capa) ?? itens[0];
  return capa ? [{ ...categoria, total: itens.length, foto: capa.foto }] : [];
});

/** Entradas do catálogo por tipo de festa, com o nome em uma etiqueta de vidro sobre a foto. */
export function Ocasioes() {
  return (
    <section className="wrap secao" id="ocasioes" aria-labelledby="ocasioes-titulo">
      <div className="secao-topo">
        <h2 id="ocasioes-titulo">Qual é a <span className="letra">sua festa?</span></h2>
      </div>
      <ul className="ocasioes">
        {ocasioes.map(({ id, nome, total, foto }) => (
          <li key={id}>
            <Link to={`${rotas.catalogo}?categoria=${id}`}>
              <Foto src={foto.src} alt="" sizes="(max-width: 48rem) 46vw, 25rem" />
              <span className="ocasiao-etiqueta vidro">
                <strong>{nome}</strong>
                <span>{total} {total === 1 ? 'modelo' : 'modelos'}</span>
                <Icone d="M5 12h14M13 6l6 6-6 6" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
