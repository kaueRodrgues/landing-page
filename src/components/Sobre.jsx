import dados from '../dados';
import { GraduationCap, MapPin, Target } from 'lucide-react';

export default function Sobre() {
  return (
    <section className="section section-soft" id="sobre">
      <div className="container">
        <div className="section-heading"><span className="eyebrow">01 / QUEM SOU</span><h2>Um pouco <span>sobre mim</span></h2></div>
        <div className="about-grid">
          <p className="about-text">{dados.sobre}</p>
          <div className="about-facts">
            <div className="fact"><GraduationCap /><div><strong>Formação</strong><span>Técnico Integrado em Informática · IFRN</span></div></div>
            <div className="fact"><MapPin /><div><strong>Instituição</strong><span>Campus Pau dos Ferros · RN</span></div></div>
            <div className="fact"><Target /><div><strong>Objetivo</strong><span>Primeira oportunidade de estágio em tecnologia</span></div></div>
          </div>
        </div>
      </div>
    </section>
  );
}