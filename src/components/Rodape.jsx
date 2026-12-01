import dados from '../dados';
import { ArrowUp } from 'lucide-react';

export default function Rodape() {
  return <footer className="footer"><div className="container footer-inner"><a className="logo" href="#inicio"><span className="logo-mark">K</span>{dados.nomeCurto}<span className="logo-ponto">.</span></a><span>© {new Date().getFullYear()} · {dados.cidade}</span><a className="back-top" href="#inicio">Voltar ao topo <ArrowUp size={15} /></a></div></footer>;
}