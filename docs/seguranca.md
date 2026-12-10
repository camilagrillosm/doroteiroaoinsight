# Segurança do site

O site é estático: não tem login, banco de dados, formulário nem servidor próprio.
Por isso, as duas formas reais de alguém mexer nele são:

1. **Alterar o repositório** (e, com isso, o que é publicado).
2. **Injetar código na página** de quem visita.

## Senha de acesso

O site publicado abre numa página que pede senha. Não é só uma tela na frente do conteúdo:
na publicação, o `index.html` inteiro é **criptografado** (AES-256-GCM, com chave derivada da senha
por PBKDF2-SHA256 com 600 mil iterações). O que fica no ar é só a página de senha e o conteúdo cifrado.
Sem a senha, não há como ler o site publicado, nem olhando o código-fonte da página.

- A senha fica só no secret `SITE_PASSWORD` do repositório; não está escrita em nenhum arquivo.
- A senha é pedida toda vez que a página carrega (inclusive ao recarregar ou abrir um link copiado);
  nada fica guardado no navegador. Dentro do site, a navegação entre seções não pede a senha de novo.
- Para trocar a senha: Settings → Secrets and variables → Actions → `SITE_PASSWORD` → Update,
  e depois Actions → "Publica no GitHub Pages" → Run workflow.

**Limites:**

- **Enquanto o repositório for público, o `index.html` sem criptografia pode ser lido no GitHub.**
  A senha protege o endereço do site, não o repositório. Para fechar isso, o repositório precisa ser
  privado, e o GitHub Pages em repositório privado exige um plano pago (GitHub Pro, Team ou Enterprise).
- Quem souber a senha pode repassá-la ou salvar a página aberta. Trocar a senha corta o acesso de quem
  tinha a antiga.
- A força da proteção depende da senha: senhas longas e difíceis de adivinhar são muito mais seguras.

## Proteções no código

| Medida | O que impede |
|---|---|
| Content Security Policy (meta tag no `index.html`) | Só o script do próprio site roda; qualquer script injetado é bloqueado pelo navegador. A página também não carrega nada de outros endereços, não envia formulários e não aceita `<base>` nem plugins. |
| Página de senha com conteúdo criptografado (`gate/`, `scripts/build.mjs`) | Quem não tem a senha não consegue ler o site publicado. |
| Fontes servidas pelo próprio site (`fonts/`) | O site não depende do Google Fonts: nenhum serviço de fora pode alterar o que é carregado, e o endereço de quem visita não é enviado a terceiros. |
| `referrer` = `no-referrer` | Ao sair do site por um link, o endereço da página não é repassado. |
| Rotas conferidas com `hasOwnProperty` | Endereços como `#__proto__` não acionam código interno por engano. |
| Workflow com permissões mínimas e actions fixadas por hash | Uma action de terceiros comprometida não consegue trocar o que é publicado sem passar por um pull request. |
| Conferência da CSP antes de publicar | Se um script mudar sem a CSP ser atualizada, a publicação para em vez de colocar no ar um site quebrado. |
| Dependabot para as actions | Atualizações de segurança das actions chegam como pull request. |

### Ao editar o `index.html`

Se mudar qualquer `<script>`, rode antes do commit:

```bash
python3 scripts/csp.py
```

## Configurações que só a dona da conta pode fazer

Estas são as mais importantes, porque protegem o acesso ao repositório:

- [ ] **Autenticação em dois fatores (2FA)** na conta do GitHub: Settings → Password and authentication.
- [ ] **Proteção da branch `main`**: Settings → Rules → Rulesets → New branch ruleset, alvo `main`,
      marcando "Restrict deletions", "Block force pushes" e "Require a pull request before merging".
- [ ] **Colaboradores**: em Settings → Collaborators, manter só quem precisa ter acesso.
- [ ] **Alertas de segurança**: Settings → Advanced Security, ativar "Dependabot alerts", "Secret protection"
      e "Push protection".
- [ ] **Relato privado de falhas**: em Settings → Advanced Security, ativar "Private vulnerability reporting".
- [ ] **Actions**: Settings → Actions → General → Workflow permissions, escolher "Read repository contents".
- [ ] **HTTPS**: Settings → Pages, conferir que "Enforce HTTPS" está marcado.
- [ ] **Aplicativos conectados**: revisar em github.com/settings/applications e github.com/settings/installations
      e remover o que não usa mais.

## Limites que existem em qualquer site no GitHub Pages

- O GitHub Pages não permite configurar cabeçalhos HTTP. Por isso a CSP vai numa meta tag, e
  proteções que só existem como cabeçalho (como impedir que o site seja exibido dentro de outro site)
  não estão disponíveis. Como o site não tem login nem ações sensíveis, o risco disso é baixo.
- O código do site é público, como em todo site: qualquer pessoa pode ver e copiar o HTML. Isso não
  permite alterar o site publicado.
