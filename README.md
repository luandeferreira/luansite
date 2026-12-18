# luansite

Site pessoal de Luan Ferreira — [luandeferreira.tech](https://luandeferreira.tech). Astro, estático, em português (`/pt`) e inglês (`/en`). A especificação está em [`SPEC.md`](SPEC.md).

## Rodar localmente

Requer Node 22 ou mais novo.

```bash
npm install
npm run dev      # servidor local em http://localhost:4321
npm run check    # astro check + validação dos JSON em data/
npm run build    # build estático em dist/
npm run preview  # serve o build
```

## Deploy

Hospedado na Vercel (plano Hobby), projeto `luansite`, ligado ao repositório `luandeferreira/luansite`. Cada push na `main` gera deploy de produção; as demais branches geram previews.

Configuração feita uma vez (já aplicada):

```bash
vercel link --project luansite
vercel git connect
vercel domains add luandeferreira.tech luansite
vercel domains add www.luandeferreira.tech luansite
```

O `www.luandeferreira.tech` redireciona (308) para `luandeferreira.tech`, e `/` redireciona para `/pt`.

## DNS (name.com)

O domínio está registrado na name.com e o DNS continua lá. Registros criados, exatamente como a Vercel indicou (`vercel domains verify`):

| Tipo | Host | Valor |
| --- | --- | --- |
| A | `@` | `216.198.79.1` |
| A | `@` | `64.29.17.1` |
| CNAME | `www` | `52906b540d697794.vercel-dns-017.com.` |

Para conferir: `vercel domains inspect luandeferreira.tech`.

## Segurança, SEO e analytics

- Cabeçalhos em `vercel.json`: CSP estrita no site (`script-src 'self'`, sem `unsafe-inline` em scripts), `nosniff`, `Referrer-Policy`, `Permissions-Policy` e `X-Frame-Options`. O painel `/keystatic` tem uma CSP própria, mais permissiva, porque o editor (React) precisa de scripts inline e do GitHub.
- Todos os scripts do site são arquivos (`/init.js` e o bundle em `/_astro/`); fontes também (`assetsInlineLimit: 0`).
- `title`/`description`/`hreflang`/Open Graph por idioma, JSON-LD de `Person`, sitemap e `robots.txt`.
- `public/og.png` (1200×630) é gerada do topo do site com `scripts/og.mjs` (precisa do Playwright e do site servido localmente).
- Vercel Web Analytics (sem cookies): o script é `/_vercel/insights/script.js`. Precisa estar **ativado** no painel da Vercel (projeto → Analytics → Enable); sem isso o script responde 404.

## Painel `/keystatic`

Edita os posts do X e do LinkedIn (`data/social/*.json`). Em desenvolvimento (`npm run dev`) grava nos arquivos locais, em `http://localhost:4321/keystatic`. Em produção entra com o GitHub e cada save vira um commit na `main`, que dispara o deploy; o texto do X chega no `npm run sync` que o build roda.

Primeiro acesso em https://luandeferreira.tech/keystatic: o Keystatic guia a criação de um GitHub App (permissão **Contents: read/write**). Ao final, cadastre na Vercel (Settings → Environment Variables, ambiente Production) estas variáveis. Nenhuma vai para o repositório:

| Variável | Origem |
| --- | --- |
| `KEYSTATIC_GITHUB_CLIENT_ID` | Client ID do GitHub App |
| `KEYSTATIC_GITHUB_CLIENT_SECRET` | Client secret do GitHub App |
| `KEYSTATIC_SECRET` | String aleatória longa (ex.: `openssl rand -hex 32`) |
| `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` | Slug do GitHub App |

`/keystatic` e `/api/keystatic` têm `noindex` (`public/robots.txt` e header `X-Robots-Tag` em `vercel.json`).

## Segredos

Nenhum segredo vai para o repositório. Variáveis de ambiente ficam na Vercel (Settings → Environment Variables) e nos GitHub Secrets. `.vercel/` e `.env*` estão no `.gitignore`.
