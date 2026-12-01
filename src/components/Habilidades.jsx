import dados from '../dados';
import { Braces, Server, Laptop, Users } from 'lucide-react';
const icones = [Braces, Server, Laptop, Users];

export default function Habilidades() {
  return (
    <section className="section section-soft" id="habilidades">
      <div className="container">
        <div className="section-heading"><span className="eyebrow">03 / CONHECIMENTOS</span><h2>Minhas <span>habilidades</span></h2><p>Conhecimentos que fazem parte da minha formação e do meu desenvolvimento.</p></div>
        <div className="skills-grid">
          {dados.habilidades.map((grupo, index) => {
            const Icone = icones[index];
            return <article className="skill-card" key={grupo.id}><div className="skill-title"><Icone size={20} /><h3>{grupo.grupo}</h3></div><div className="skill-tags">{grupo.itens.map(item => <span key={item}>{item}</span>)}</div></article>;
          })}
        </div>
      </div>
    </section>
  );
}