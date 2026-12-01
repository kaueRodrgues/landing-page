// Edite este arquivo para atualizar as informações do seu portfólio.
const dados = {
  nome: 'Kauê Rodrigues de Oliveira',
  nomeCurto: 'Kauê Rodrigues',
  titulo: 'Técnico em Informática',
  cidade: 'Pilões – RN',
  frase: 'Transformo ideias em soluções digitais, unindo desenvolvimento, tecnologia e criatividade.',
  sobre: 'Sou estudante do curso Técnico Integrado em Informática do Instituto Federal do Rio Grande do Norte (IFRN), Campus Pau dos Ferros. Durante minha formação, venho desenvolvendo conhecimentos em programação, desenvolvimento web, banco de dados e infraestrutura. Meu objetivo é continuar aprendendo, participar de projetos reais e conquistar minha primeira oportunidade de estágio na área de tecnologia.',
  servicos: [
    { id: 1, icone: 'code', nome: 'Desenvolvimento de sites', descricao: 'Criação de páginas e aplicações web com HTML, CSS, JavaScript e React.' },
    { id: 2, icone: 'monitor', nome: 'Manutenção de computadores', descricao: 'Instalação de programas, configuração e identificação de problemas básicos.' },
    { id: 3, icone: 'network', nome: 'Redes de computadores', descricao: 'Configuração básica de redes, endereçamento IP e organização de conexões.' },
    { id: 4, icone: 'wrench', nome: 'Suporte técnico', descricao: 'Apoio na utilização de sistemas, resolução de dúvidas e suporte ao usuário.' }
  ],
  habilidades: [
    { id: 1, grupo: 'Desenvolvimento', itens: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Python'] },
    { id: 2, grupo: 'Infraestrutura', itens: ['Redes de computadores', 'TCP/IP', 'Configuração de equipamentos', 'Manutenção básica'] },
    { id: 3, grupo: 'Ferramentas', itens: ['Git e GitHub', 'VS Code', 'Vite', 'SQLite', 'SQL'] },
    { id: 4, grupo: 'Comportamentais', itens: ['Trabalho em equipe', 'Organização', 'Comunicação', 'Aprendizado contínuo'] }
  ],
  projetos: [
    {
      id: 1,
      nome: 'API de Reservas Públicas',
      descricao: 'Projeto acadêmico para facilitar a solicitação e o gerenciamento de reservas de espaços públicos, como quadras e ginásios.',
      tecnologias: ['Python', 'FastAPI', 'SQLite'],
      imagem: '/images/projeto-reservas.svg',
      github: 'https://github.com/Reserva-de-locais/demo-repository',
      online: ''
    },
    {
      id: 2,
      nome: 'Achados e Perdidos',
      descricao: 'Aplicação web acadêmica pensada para organizar o registro e a consulta de objetos perdidos e encontrados.',
      tecnologias: ['React', 'JavaScript', 'CSS', 'Axios'],
      imagem: '/images/projeto-achados.svg',
      github: 'https://github.com/kaueRodrgues/achadoseperdidos-front',
      online: ''
    },
    {
      id: 3,
      nome: 'Site Institucional IFRN',
      descricao: 'Projeto de estudo com navegação entre páginas e apresentação de cursos utilizando React e React Router.',
      tecnologias: ['React', 'Vite', 'React Router', 'CSS'],
      imagem: '/images/projeto-ifrn.svg',
      github: 'https://github.com/',
      online: ''
    }
  ],
  trajetoria: [
    { id: 1, periodo: 'Ingresso no IFRN', titulo: 'Início da formação técnica', descricao: 'Entrada no Técnico Integrado em Informática no Campus Pau dos Ferros.' },
    { id: 2, periodo: 'Primeiros projetos', titulo: 'Lógica e programação', descricao: 'Desenvolvimento de atividades com Python, HTML, CSS, JavaScript e banco de dados.' },
    { id: 3, periodo: 'Projetos integradores', titulo: 'Aplicações para problemas reais', descricao: 'Participação no desenvolvimento de sistemas web e APIs como parte das atividades do curso.' },
    { id: 4, periodo: 'Próximos passos', titulo: 'Evolução profissional', descricao: 'Aprofundar conhecimentos, construir novos projetos e buscar uma oportunidade de estágio.' }
  ],
  contato: {
    email: 'kauerodriguesdeoliveira81@gmail.com',
    linkedin: 'https://www.linkedin.com/',
    github: 'https://github.com/kaueRodrgues'
  }
};

export default dados;