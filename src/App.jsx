import React from 'react';
import { useState } from 'react';
import { Menu, X, ArrowUpRight, Github, Linkedin, Mail, Code2, Monitor, Network, Wrench, ExternalLink } from 'lucide-react';
import dados from './dados';
import Cabecalho from './components/Cabecalho';
import Inicio from './components/Inicio';
import Sobre from './components/Sobre';
import Servicos from './components/Servicos';
import Habilidades from './components/Habilidades';
import Projetos from './components/Projetos';
import Trajetoria from './components/Trajetoria';
import Contato from './components/Contato';
import Rodape from './components/Rodape';

export default function App() {
  return (
    <>
      <Cabecalho />
      <main>
        <Inicio />
        <Sobre />
        <Servicos />
        <Habilidades />
        <Projetos />
        <Trajetoria />
        <Contato />
      </main>
      <Rodape />
    </>
  );
}