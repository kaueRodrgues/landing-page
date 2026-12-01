import { Github, ExternalLink } from 'lucide-react';

export default function CardProjeto({ projeto }) {
  return (
    <article className="project-card">
      <div className="project-image"><img src={projeto.imagem} alt={`Ilustração do projeto ${projeto.nome}`} /><span className="project-image-label">PROJETO 0{projeto.id}</span></div>
      <div className="project-info">
        <h3>{projeto.nome}</h3><p>{projeto.descricao}</p>
        <div className="project-tags">{projeto.tecnologias.map(tecnologia => <span key={tecnologia}>{tecnologia}</span>)}</div>
        <div className="project-links"><a href={projeto.github} target="_blank" rel="noreferrer"><Github size={16} /> Código no GitHub</a>{projeto.online && <a href={projeto.online} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Ver online</a>}</div>
      </div>
    </article>
  );
}