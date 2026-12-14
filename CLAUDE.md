# CLAUDE.md — luansite

Site pessoal do Luan Ferreira (luandeferreira.tech). A fonte da verdade é `SPEC.md`: leia antes de qualquer tarefa.

## Como trabalhar
- Uma issue por vez, sempre no repositório `luandeferreira/luansite`. Se a issue pedida não existir, crie com `gh issue create` antes de começar.
- Branch por issue (`feat/<numero>-<slug>`), commits pequenos, PR com `Closes #<numero>` e checklist dos critérios de aceite.
- Antes de abrir o PR: `npm run build` sem erros e verificação visual em 1440px e 390px.
- Não faça merge sozinho: o Luan revisa e faz o merge.

## Regras
- Design: leia o Figma pelo MCP **Figwright** (arquivo "Site pessoal"). Não use o MCP oficial do Figma. Se o Figwright não responder, use as capturas em `docs/design/`.
- Tom dos textos: sóbrio e factual, sem marketing. Português do Brasil em `/pt`, inglês em `/en`.
- X: nunca a API paga e nunca `widgets.js`. Só oEmbed no build, salvando o texto.
- Sem servidor e sem banco: site estático; só o `/keystatic` roda no servidor.
- Segredos só em variáveis de ambiente (Vercel / GitHub Secrets); nunca no repositório.
- DNS na name.com é feito pelo Luan: mostre os registros exatos que a Vercel pedir e espere a confirmação.
- Não invente dados (anos, números, nomes). Se faltar algo, deixe um `TODO(luan)` visível no PR.

## Comandos
- `npm run dev` — servidor local
- `npm run sync` — atualiza `data/` (GitHub, Medium, X, LinkedIn)
- `npm run build` — `sync` + build estático
- `npm run check` — `astro check` + validação dos JSON
