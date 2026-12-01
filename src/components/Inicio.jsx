import { ArrowUpRight, Github } from 'lucide-react';
import dados from '../dados';

export default function Inicio() {
  return (
    <section className="hero section" id="inicio">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="eyebrow"><span className="status-dot" /> DISPONÍVEL PARA APRENDER E COLABORAR</span>
          <h1>Olá, eu sou <span>{dados.nomeCurto}.</span></h1>
          <h2>{dados.titulo} <b>·</b> Desenvolvedor em formação</h2>
          <p>{dados.frase}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projetos">Ver meus projetos <ArrowUpRight size={18} /></a>
            <a className="button button-outline" href="#contato">Entrar em contato</a>
          </div>
          <div className="hero-social"><a href={dados.contato.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a><span>·</span><span>{dados.cidade}</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-glow" />
          <div className="code-window">
            <div className="window-top"><div><i /><i /><i /></div><span>kauê.js</span></div>
            <div className="code-content">
              <p><span className="code-muted">01</span> <span className="code-purple">const</span> <span className="code-blue">desenvolvedor</span> = {'{'}</p>
              <p><span className="code-muted">02</span> &nbsp; nome: <span className="code-green">'Kauê'</span>,</p>
              <p><span className="code-muted">03</span> &nbsp; área: <span className="code-green">'Tecnologia'</span>,</p>
              <p><span className="code-muted">04</span> &nbsp; foco: <span className="code-green">'Desenvolvimento web'</span>,</p>
              <p><span className="code-muted">05</span> &nbsp; aprendendo: [</p>
              <p><span className="code-muted">06</span> &nbsp;&nbsp; <span className="code-orange">'React'</span>, <span className="code-orange">'Python'</span>,</p>
              <p><span className="code-muted">07</span> &nbsp;&nbsp; <span className="code-orange">'Banco de dados'</span></p>
              <p><span className="code-muted">08</span> &nbsp; ]</p>
              <p><span className="code-muted">09</span> {'}'};</p>
              <p className="code-cursor"><span className="code-muted">10</span> <span className="code-purple">console</span>.log(<span className="code-green">'Vamos construir?'</span>);</p>
            </div>
          </div>
          <div className="floating-tag tag-one"> &lt; /&gt; Código</div>
          <div className="floating-tag tag-two">✦ Criatividade</div>
        </div>
      </div>
      <a className="scroll-hint" href="#sobre">ROLE PARA CONHECER <span>↓</span></a>
    </section>
  );
}