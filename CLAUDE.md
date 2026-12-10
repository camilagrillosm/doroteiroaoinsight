# CLAUDE.md

Orientações para o Claude ao trabalhar neste repositório.

## Projeto

doroteiroaoinsight ("do roteiro ao insight"): site acadêmico estático sobre o profissional de consumer insights na era da IA.

- O conteúdo do site está em `index.html` (HTML, CSS e JavaScript juntos, sem dependências).
- O site publicado é protegido por senha: `scripts/build.mjs` criptografa o `index.html` (AES-256-GCM,
  PBKDF2-SHA256) e o embute na página de acesso `gate/template.html`. A senha vem do secret
  `SITE_PASSWORD` do repositório e nunca deve ser escrita em arquivos do repositório.
- Publicado pelo GitHub Pages a partir da `main`, na raiz: https://camilagrillosm.github.io/doroteiroaoinsight/
- O progresso do visitante fica no `localStorage` do navegador (chave `roteiro-insight-progresso-v1`).
- Fontes (Space Mono e DM Sans) servidas pelo próprio site, em `fonts/`; não usar recursos de outros domínios.
- Segurança: ver `docs/seguranca.md`. A CSP do `index.html` lista o hash de cada script; depois de mudar
  qualquer `<script>`, rodar `python3 scripts/csp.py`. A publicação falha se a CSP estiver desatualizada.

## Idioma

- Conversa, documentação e mensagens de commit em português do Brasil.
- Nomes de variáveis, funções e arquivos de código em inglês, salvo decisão em contrário.

## Convenções

- Nunca fazer commit de `.env` nem de chaves de API; usar `.env.example` como modelo.
- Trabalhar em branch própria; não fazer push direto na `main`.
- Registrar decisões importantes (stack, arquitetura) em `docs/decisoes.md`.

## Comandos

- Ver o conteúdo localmente: `python3 -m http.server 8000` e abrir http://localhost:8000
- Gerar a versão protegida: `SITE_PASSWORD='...' node scripts/build.mjs` (saída em `_site/`, ignorada pelo Git).
  A página de acesso precisa de HTTPS ou `localhost` para decifrar (Web Crypto).
- Não há testes automatizados; conferir no navegador (desktop e celular) antes de abrir PR.
