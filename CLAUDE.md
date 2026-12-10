# CLAUDE.md

Orientações para o Claude ao trabalhar neste repositório.

## Projeto

doroteiroaoinsight ("do roteiro ao insight"): site acadêmico estático sobre o profissional de consumer insights na era da IA.

- Tudo está em `index.html` (HTML, CSS e JavaScript juntos, sem build nem dependências).
- Publicado pelo GitHub Pages a partir da `main`, na raiz: https://camilagrillosm.github.io/doroteiroaoinsight/
- O progresso do visitante fica no `localStorage` do navegador (chave `roteiro-insight-progresso-v1`).
- Fontes vêm do Google Fonts (Space Mono e DM Sans).

## Idioma

- Conversa, documentação e mensagens de commit em português do Brasil.
- Nomes de variáveis, funções e arquivos de código em inglês, salvo decisão em contrário.

## Convenções

- Nunca fazer commit de `.env` nem de chaves de API; usar `.env.example` como modelo.
- Trabalhar em branch própria; não fazer push direto na `main`.
- Registrar decisões importantes (stack, arquitetura) em `docs/decisoes.md`.

## Comandos

- Ver localmente: `python3 -m http.server 8000` e abrir http://localhost:8000
- Não há build nem testes automatizados; conferir no navegador (desktop e celular) antes de abrir PR.
