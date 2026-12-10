# doroteiroaoinsight

> Do roteiro ao insight.

## Sobre

Site acadêmico interativo sobre o futuro do profissional de pesquisa e consumer insights na era da inteligência artificial. O visitante percorre mapas mentais de competências e um painel que avalia, tópico a tópico, se a IA gera insights com a qualidade de um profissional.

Projeto semestral da disciplina IA e Aplicações em Ciências Sociais (4º semestre), feito por Camila Grillo e Laura Braghetti.

**Site no ar:** https://camilagrillosm.github.io/doroteiroaoinsight/

## Estrutura

```
.
├── index.html     # O conteúdo do site (HTML, CSS e JavaScript num arquivo só)
├── gate/          # Página de senha que abre o site publicado
├── fonts/         # Fontes do site (servidas pelo próprio site)
├── scripts/       # build.mjs: gera o site protegido; csp.py: atualiza a CSP do index.html
├── .github/       # Workflow de publicação e Dependabot
├── .nojekyll      # Faz o GitHub Pages servir os arquivos sem processá-los
├── docs/          # Documentação e decisões do projeto
├── .env.example   # Modelo das variáveis de ambiente
└── README.md
```

## Como começar

1. Clone o repositório:
   ```bash
   git clone https://github.com/camilagrillosm/doroteiroaoinsight.git
   cd doroteiroaoinsight
   ```
2. Copie o modelo de variáveis de ambiente:
   ```bash
   cp .env.example .env
   ```
3. Para ver o site localmente, abra o `index.html` no navegador, ou sirva a pasta:
   ```bash
   python3 -m http.server 8000
   ```
   e acesse http://localhost:8000.

## Publicação

O site é publicado pelo GitHub Pages a partir da branch `main`, na raiz do repositório. Cada merge na `main` atualiza o site em cerca de um minuto, pelo workflow `.github/workflows/pages.yml`.

O site publicado pede uma senha. O conteúdo é criptografado na publicação com a senha guardada no
secret `SITE_PASSWORD` (Settings → Secrets and variables → Actions). Para trocar a senha, edite esse
secret e rode o workflow de novo (aba Actions → Publica no GitHub Pages → Run workflow).

## Segurança

Veja [docs/seguranca.md](docs/seguranca.md). Ao mudar algum `<script>` do `index.html`, rode `python3 scripts/csp.py`.

## Fluxo de trabalho

- `main` é a branch estável.
- Cada mudança é feita numa branch própria e entra na `main` via pull request.
- Mensagens de commit curtas e no imperativo (ex.: "Adiciona leitura de roteiros").
