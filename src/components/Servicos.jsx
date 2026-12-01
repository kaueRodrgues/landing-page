import { Code2, Monitor, Network, Wrench } from 'lucide-react';
import dados from '../dados';
const icones = { code: Code2, monitor: Monitor, network: Network, wrench: Wrench };

export default function Servicos() {
  return (
    <section className="section" id="servicos">
      <div className="container">
        <div className="section-heading"><span className="eyebrow">02 / O QUE POSSO FAZER</span><h2>Serviços e <span>soluções</span></h2><p>Áreas em que venho desenvolvendo conhecimentos durante minha formação.</p></div>
        <div className="service-grid">
          {dados.servicos.map(item => {
            const Icone = icones[item.icone];
            return <article className="service-card" key={item.id}><div className="icon-box"><Icone size={23} /></div><h3>{item.nome}</h3><p>{item.descricao}</p><span className="card-number">0{item.id}</span></article>;
          })}
        </div>
      </div>
    </section>
  );
}