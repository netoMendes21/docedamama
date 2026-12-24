import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { rotas } from './caminhos';
import { Icone, Instagram, Marca } from './componentes';

const secoes = [
  { id: 'ocasioes', nome: 'Ocasiões' },
  { id: 'quem-faz', nome: 'Quem faz' },
  { id: 'como-pedir', nome: 'Como pedir' },
];

/** Barra de vidro fixa no topo. No celular, os links abrem em um painel logo abaixo dela. */
export function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);

  useEffect(() => {
    if (!aberto) return;

    const aoTeclar = (evento: KeyboardEvent) => evento.key === 'Escape' && setAberto(false);
    window.addEventListener('keydown', aoTeclar);
    return () => window.removeEventListener('keydown', aoTeclar);
  }, [aberto]);

  return (
    <header className="cabecalho">
      <div className="cabecalho-linha">
        <Marca aoClicar={fechar} />
        <nav className="menu" id="menu" aria-label="Principal" data-aberto={aberto || undefined}>
          <Link className="menu-celular" to={rotas.inicio} onClick={fechar}>Início</Link>
          {secoes.map(({ id, nome }) => <Link key={id} to={`${rotas.inicio}#${id}`} onClick={fechar}>{nome}</Link>)}
          <div className="menu-celular"><Instagram /></div>
        </nav>
        <NavLink className="cabecalho-link" to={rotas.catalogo} onClick={fechar}>Catálogo</NavLink>
        <button
          className="menu-botao"
          type="button"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={aberto}
          aria-controls="menu"
          onClick={() => setAberto(!aberto)}
        >
          <Icone d={aberto ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16'} />
        </button>
      </div>
      {aberto && <div className="menu-fundo" onClick={fechar} />}
    </header>
  );
}
