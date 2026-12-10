# Segurança do site

O site é estático: não tem login, banco de dados, formulário nem servidor próprio.
Por isso, as duas formas reais de alguém mexer nele são:

1. **Alterar o repositório** (e, com isso, o que é publicado).
2. **Injetar código na página** de quem visita.

## Proteções no código

| Medida | O que impede |
|---|---|
| Content Security Policy (meta tag no `index.html`) | Só o script do próprio site roda; qualquer script injetado é bloqueado pelo navegador. A página também não carrega nada de outros endereços, não envia formulários e não aceita `<base>` nem plugins. |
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
