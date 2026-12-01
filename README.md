# Landing page profissional — Kauê Rodrigues

Projeto desenvolvido com React + Vite, JavaScript e CSS puro para a atividade de Programação para Internet do IFRN.

## Como executar

1. Instale o Node.js (versão LTS).
2. Abra esta pasta no VS Code.
3. Abra o terminal dentro da pasta do projeto.
4. Execute:

```bash
npm install
npm run dev
```

5. Acesse o endereço local mostrado no terminal (normalmente `http://localhost:5173`).

## Antes de publicar

Edite `src/dados.js` e confira:
- cidade;
- texto de apresentação;
- links dos repositórios dos projetos;
- e-mail e LinkedIn.

O GitHub já está configurado com o perfil informado. O terceiro projeto usa um link genérico até você colocar o repositório correto.

## Gerar versão de produção

```bash
npm run build
```

Os arquivos prontos para publicação serão gerados na pasta `dist`.

## Estrutura

- `src/dados.js`: textos e listas de conteúdo da página.
- `src/components/`: um componente para cada seção e o componente `CardProjeto`.
- `src/style.css`: estilos e adaptação para celular.
- `public/images/`: imagens ilustrativas dos projetos.
- `public/favicon.svg`: ícone da página.
