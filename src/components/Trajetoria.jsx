import dados from '../dados';
import { GraduationCap } from 'lucide-react';

export default function Trajetoria() {
  return (
    <section className="section section-soft" id="trajetoria">
      <div className="container">
        <div className="section-heading"><span className="eyebrow">05 / MINHA CAMINHADA</span><h2>Trajetória <span>acadêmica</span></h2><p>Etapas da minha formação e os próximos objetivos.</p></div>
        <div className="timeline">
          {dados.trajetoria.map(item => <article className="timeline-item" key={item.id}><div className="timeline-marker"><GraduationCap size={17} /></div><div className="timeline-content"><span>{item.periodo}</span><h3>{item.titulo}</h3><p>{item.descricao}</p></div></article>)}
        </div>
      </div>
    </section>
  );
}