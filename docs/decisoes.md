# Registro de decisões

Cada decisão relevante do projeto entra aqui, com data, o que foi decidido e por quê.

## 2026-12-10: Estrutura inicial do repositório

- Criados README, CLAUDE.md, .gitignore, .editorconfig, .gitattributes e .env.example.
- Stack ainda não definida; o .gitignore já cobre Node e Python.

## 2026-12-10: Site estático publicado pelo GitHub Pages

- O site, feito como artefato no Claude, foi trazido para o repositório como `index.html`.
- Ele é autocontido (sem build nem dependências), então o GitHub Pages serve direto da raiz da `main`.
- A meta tag interna `claude:search` virou `description` e tags Open Graph, para buscadores e prévias de link.
- Adicionado `.nojekyll` para o Pages não processar os arquivos com Jekyll.
