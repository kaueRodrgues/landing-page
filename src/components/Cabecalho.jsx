import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import dados from '../dados';

const links = [
  ['Sobre', '#sobre'], ['Serviços', '#servicos'], ['Habilidades', '#habilidades'],
  ['Projetos', '#projetos'], ['Trajetória', '#trajetoria'], ['Contato', '#contato']
];

export default function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  return (
    <header className="header">
      <nav className="nav container">
        <a className="logo" href="#inicio"><span className="logo-mark">K</span>{dados.nomeCurto}<span className="logo-ponto">.</span></a>
        <button className="menu-toggle" onClick={() => setAberto(!aberto)} aria-label="Abrir menu">
          {aberto ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={`nav-links ${aberto ? 'aberto' : ''}`}>
          {links.map(([nome, href]) => <a key={href} href={href} onClick={() => setAberto(false)}>{nome}</a>)}
        </div>
      </nav>
    </header>
  );
}