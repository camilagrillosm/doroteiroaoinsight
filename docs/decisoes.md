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

## 2026-12-10: Reforço de segurança

- Content Security Policy por meta tag (o GitHub Pages não permite cabeçalhos), com hash do script.
- Fontes servidas pelo próprio site no lugar do Google Fonts, para não depender de terceiros.
- Workflow de publicação com permissões mínimas, actions fixadas por hash e conferência da CSP.
- Dependabot para as actions e SECURITY.md para relatos privados.
- Detalhes e checklist das configurações da conta em `docs/seguranca.md`.
