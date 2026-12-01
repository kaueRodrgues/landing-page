import dados from '../dados';
import CardProjeto from './CardProjeto';

export default function Projetos() {
  return (
    <section className="section" id="projetos">
      <div className="container">
        <div className="section-heading"><span className="eyebrow">04 / O QUE JÁ CONSTRUÍ</span><h2>Projetos em <span>destaque</span></h2><p>Alguns trabalhos e experiências desenvolvidos durante o curso técnico.</p></div>
        <div className="projects-grid">{dados.projetos.map(projeto => <CardProjeto key={projeto.id} projeto={projeto} />)}</div>
      </div>
    </section>
  );
}