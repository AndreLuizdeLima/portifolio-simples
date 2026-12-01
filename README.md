# Portfólio — Andre Luiz de Lima

Portfólio em React com Vite. Nesta primeira etapa, o conteúdo permanece estático, preservando o visual, as informações e os badges do site original.

## Executar localmente

Use Node.js 22.12+ e npm.

```bash
npm install
npm run dev
```

Acesse o endereço informado pelo Vite no terminal.

## Gerar a versão de produção

```bash
npm run build
npm run preview
```

O build gera a pasta `dist/`, que deve ser servida pela hospedagem estática. O comando `preview` serve para conferir o build localmente.

## Estrutura

- `src/App.jsx`: composição da página.
- `src/components/`: cabeçalho, apresentação, formação, tecnologias, contato e rodapé.
- `src/data/technologies.js`: lista estática de tecnologias e URLs dos badges.
- `src/styles.css`: estilos e regras responsivas originais.
- `public/favicon.ico`: ícone do site.

A navegação usa âncoras e os contatos continuam sendo links. Fontes e badges são carregados de serviços externos. Não há backend nem integração com APIs nesta etapa.
