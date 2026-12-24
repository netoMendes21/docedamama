import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Link, useLocation, useNavigate } from 'react-router';
import { rotas } from './caminhos';
import { Foto, Icone, Setas, WhatsApp } from './componentes';
import type { ItemCatalogo } from './conteudo';

/*
 * Galeria do catálogo, adaptada do componente ProjectGalleryLine, do Framer:
 * abas com linha deslizante, fotos que sobem ao entrar na tela e foto ampliada ao tocar.
 */

const suave = [.16, 1, .3, 1] as const;

/** Distância mínima, em pixels, para o dedo passar de uma foto para a outra. */
const arrasteMinimo = 60;

export type Aba = { id: string; nome: string };

export function Abas({ abas, ativa, aoEscolher }: { abas: Aba[]; ativa: string; aoEscolher: (id: string) => void }) {
  const trilho = useRef<HTMLDivElement>(null);

  // No celular as abas correm de lado: a escolhida vem para o meio, sem mexer na rolagem da página.
  useEffect(() => {
    const elemento = trilho.current;
    const aba = elemento?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!elemento || !aba) return;
    elemento.scrollTo({ left: aba.offsetLeft - (elemento.clientWidth - aba.offsetWidth) / 2, behavior: 'smooth' });
  }, [ativa]);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="abas" layoutRoot>
        <motion.div className="abas-trilho" ref={trilho} layoutScroll role="group" aria-label="Filtrar por ocasião">
          {abas.map(({ id, nome }) => (
            <button key={id} type="button" aria-pressed={id === ativa} onClick={() => aoEscolher(id)}>
              {nome}
              {id === ativa && <motion.span className="abas-linha" layoutId="abas-linha" transition={{ type: 'spring', stiffness: 500, damping: 35 }} />}
            </button>
          ))}
        </motion.div>
      </motion.div>
    </MotionConfig>
  );
}

/** Foto ampliada, com o pedido logo abaixo. O `dialog` do navegador cuida do foco e da tecla Esc. */
function Ampliada({ item, passar, aoFechar }: { item: ItemCatalogo; passar?: (direcao: number) => void; aoFechar: () => void }) {
  const janela = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const elemento = janela.current;
    elemento?.showModal();
    return () => elemento?.close();
  }, []);

  return (
    <motion.dialog
      ref={janela}
      className="ampliada"
      aria-label={item.nome}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: .25 }}
      onCancel={(evento) => { evento.preventDefault(); aoFechar(); }}
      onKeyDown={({ key }) => {
        if (key === 'ArrowLeft') passar?.(-1);
        if (key === 'ArrowRight') passar?.(1);
      }}
      onClick={({ target, currentTarget }) => { if (target === currentTarget) aoFechar(); }}
    >
      <motion.figure
        key={item.id}
        initial={{ scale: .95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        drag={passar ? 'x' : false}
        dragSnapToOrigin
        dragElastic={.35}
        dragConstraints={{ left: 0, right: 0 }}
        onDragEnd={(_, { offset }) => { if (Math.abs(offset.x) > arrasteMinimo) passar?.(offset.x < 0 ? 1 : -1); }}
      >
        <Foto {...item.foto} sizes="(max-width: 48rem) 92vw, 36rem" prioridade />
      </motion.figure>
      <div className="ampliada-dados">
        <p aria-live="polite">{item.nome}</p>
        <div>
          <WhatsApp produto={item}>Quero um assim</WhatsApp>
          <Link to={`${rotas.catalogo}/${item.id}`}>Ver detalhes</Link>
        </div>
      </div>
      {passar && <Setas rotulo="bolo" passar={passar} />}
      <button className="ampliada-fechar" type="button" aria-label="Fechar foto" onClick={aoFechar}><Icone d="M6 6l12 12M18 6L6 18" /></button>
    </motion.dialog>
  );
}

/** `chave` identifica a lista: quando muda, as fotos antigas somem e as novas sobem. */
export function Galeria({ itens, chave }: { itens: ItemCatalogo[]; chave: string }) {
  const { search, state } = useLocation();
  const navegar = useNavigate();
  const indice = itens.findIndex(({ id }) => id === (state as { foto?: string } | null)?.foto);

  // A foto aberta fica no histórico: o "voltar" do celular fecha a foto em vez de sair do catálogo.
  function abrir(id: string, trocar = false) {
    void navegar({ search }, { state: { foto: id }, replace: trocar, preventScrollReset: true });
  }

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait" initial={false}>
        <motion.ul key={chave} className="galeria" exit={{ opacity: 0, y: 20, transition: { duration: .2, ease: 'easeIn' } }}>
          {itens.map((item, posicao) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -40px' }}
              transition={{ duration: 1.4, delay: (posicao % 4) * .12, ease: suave }}
            >
              <button type="button" aria-label={`Ampliar ${item.nome}`} onClick={() => abrir(item.id)} style={{ '--altura': `${item.altura ?? 58}%` } as CSSProperties}>
                <Foto src={item.foto.src} alt="" sizes="(max-width: 48rem) 46vw, (max-width: 70rem) 30vw, 19rem" />
              </button>
              <Link to={`${rotas.catalogo}/${item.id}`}>{item.nome}</Link>
            </motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>
      <AnimatePresence>
        {indice >= 0 && (
          <Ampliada
            key="ampliada"
            item={itens[indice]}
            passar={itens.length > 1 ? (direcao) => abrir(itens[(indice + direcao + itens.length) % itens.length].id, true) : undefined}
            aoFechar={() => void navegar(-1)}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
