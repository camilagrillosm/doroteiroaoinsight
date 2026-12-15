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

## 2026-12-10: Acesso por senha

- O site publicado pede senha. Em vez de só esconder a página (o que qualquer um contorna pelo código-fonte),
  o conteúdo é criptografado na publicação e decifrado no navegador com a senha (AES-256-GCM + PBKDF2).
- A senha fica no secret `SITE_PASSWORD`; a publicação falha se ele não existir, para nunca pôr no ar
  um site sem proteção.
- Limite conhecido: com o repositório público, o `index.html` continua legível no GitHub.

## 2026-12-10: Senha pedida a cada carregamento

- Removido o "lembrar a senha nesta aba" (`sessionStorage`). Abas duplicadas copiavam a chave e abriam o site
  sem senha. Agora a senha é pedida sempre que a página carrega; a navegação interna continua livre.

## 2026-12-15: Página de senha removida

- A pedido da dona do projeto, o site voltou a ser público, sem senha. Saíram `gate/` e `scripts/build.mjs`,
  e o workflow volta a publicar o `index.html` direto. As demais proteções (CSP, fontes próprias,
  workflow com permissões mínimas) continuam.
- O secret `SITE_PASSWORD` deixou de ser usado e pode ser apagado.
