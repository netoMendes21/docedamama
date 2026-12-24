import confeiteira from '../assets/confeiteira.webp';
import { confeiteira as quem, marca } from './conteudo';

/** Retrato da confeiteira com a história dela ao lado. O texto fica em conteudo.ts. */
export function QuemFaz() {
  return (
    <section className="wrap quem-faz" id="quem-faz" aria-labelledby="quem-faz-titulo">
      <div className="quem-faz-foto">
        <img src={confeiteira} alt={`${quem.nome}, confeiteira da ${marca.nome}, com uma espátula dourada e um saco de confeitar`} width={960} height={1446} loading="lazy" decoding="async" />
      </div>
      <div className="quem-faz-texto">
        <h2 id="quem-faz-titulo">Quem faz é a <span className="letra">{quem.nome}</span></h2>
        {quem.historia.map((paragrafo) => <p key={paragrafo}>{paragrafo}</p>)}
      </div>
    </section>
  );
}
