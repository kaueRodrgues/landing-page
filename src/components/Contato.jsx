import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import dados from '../dados';

export default function Contato() {
  const emailValido = dados.contato.email !== 'SEU_EMAIL_AQUI';
  return (
    <section className="section contact-section" id="contato">
      <div className="container contact-container">
        <span className="eyebrow">06 / VAMOS CONVERSAR</span>
        <h2>Tem um projeto em mente?<br /><span>Vamos construir juntos.</span></h2>
        <p>Estou aberto a aprender, trocar experiências e conhecer novas oportunidades na área de tecnologia.</p>
        <div className="contact-links">
          <a href={emailValido ? `mailto:${dados.contato.email}` : 'https://mail.google.com/'} target={emailValido ? undefined : '_blank'} rel="noreferrer"><Mail size={19} /><span>{emailValido ? dados.contato.email : 'E-mail'}</span><ArrowUpRight size={17} /></a>
          <a href={dados.contato.linkedin} target="_blank" rel="noreferrer"><Linkedin size={19} /><span>LinkedIn</span><ArrowUpRight size={17} /></a>
          <a href={dados.contato.github} target="_blank" rel="noreferrer"><Github size={19} /><span>GitHub</span><ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
  );
}