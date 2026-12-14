# Prompts para o Claude Code

Rode na pasta `~/dev/luansite`, um por vez, na ordem. Cada um é uma única issue no repositório `luandeferreira/luansite`. Revise e faça o merge do PR antes de rodar o próximo.

---

## 1. Base do site: Astro, PT/EN e layout do Figma

```
Repositório: luandeferreira/luansite. A pasta atual (~/dev/luansite) é o projeto. Se ainda não for um repositório git ligado ao GitHub, rode `gh repo create luandeferreira/luansite --public --source=. --remote=origin` e faça o primeiro push na main.
Issue: "Base do site: Astro, PT/EN e layout do Figma". Se a issue não existir, crie com `gh issue create`. Trabalhe numa branch e abra um PR que feche a issue.

Leia SPEC.md e CLAUDE.md antes de começar. Siga as seções 3, 4, 5 e 6 da SPEC.

Tarefas:
- Crie o projeto Astro com os comandos da seção 3 da SPEC (sem apagar SPEC.md, CLAUDE.md, PROMPTS.md, docs/ e os arquivos que o Luan colocou na raiz).
- i18n nativo: /pt (padrão) e /en; / redireciona para /pt; seletor PT/EN no menu mantém a seção atual.
- Implemente o layout do Figma "Site pessoal" via MCP Figwright (frame "Luan Ferreira — Home · Desktop 1440"), com os tokens e as fontes da seção 4. Use docs/design/*.png como conferência.
- Seções na ordem da seção 5. Foto: public/foto.jpg (se não existir, use foto-original.png recortada no rosto). Currículos: public/cv-pt.pdf e public/cv-en.pdf (se não existirem, deixe o link com TODO(luan)).
- Conteúdo em src/content/{pt,en}/*.md e data/*.json com os textos atuais do design; versão EN traduzida no mesmo tom.
- Ícones reais (SVG) de GitHub, LinkedIn, Medium e X; links da seção 2 da SPEC.
- data/feed.json com os 5 posts do design marcados como exemplo ("example": true), para o layout ter dados até a issue 3.
- Responsivo até 390px conforme a seção 4.
- Scripts no package.json: dev, build, check (sync entra na issue 3).

Critérios de aceite: `npm run build` sem erros; /pt e /en renderizam; layout fiel às capturas em 1440px; legível e sem rolagem horizontal em 390px; filtros PT/EN e por fonte funcionando.
```

## 2. Deploy na Vercel com o domínio luandeferreira.tech

```
Repositório: luandeferreira/luansite.
Issue: "Deploy na Vercel com o domínio luandeferreira.tech". Se a issue não existir, crie com `gh issue create`. Trabalhe numa branch e abra um PR que feche a issue.

Leia SPEC.md seção 9.

Tarefas:
- Ligue a pasta ao projeto da Vercel (`vercel link`) e conecte o repositório para deploy automático a cada push na main.
- Adicione luandeferreira.tech e www.luandeferreira.tech; www redireciona para o domínio sem www.
- Rode `vercel domains inspect luandeferreira.tech` e me mostre numa tabela os registros de DNS que eu devo criar na name.com (tipo, host, valor), exatamente como a Vercel retornar. Pare e espere eu confirmar que criei.
- Depois da confirmação, verifique HTTPS ativo, o redirecionamento do www e / → /pt.
- Documente no README: como rodar localmente, como fazer deploy e os registros de DNS usados.

Critérios de aceite: https://luandeferreira.tech abre o site; www redireciona; README atualizado.
```

## 3. Script de sincronização: GitHub, Medium, X e LinkedIn

```
Repositório: luandeferreira/luansite.
Issue: "Script de sincronização: GitHub, Medium, X e LinkedIn". Se a issue não existir, crie com `gh issue create`. Trabalhe numa branch e abra um PR que feche a issue.

Leia SPEC.md seções 6 e 7 e siga todas as regras de lá.

Tarefas:
- Crie scripts/sync.mjs que gera data/projects.json e data/feed.json a partir de: GitHub (repos de luandeferreira com tópico "portfolio"), Medium (https://medium.com/feed/@lhferreirad), X (oEmbed para cada data/social/*.json com fonte x) e LinkedIn (data/social/*.json com fonte linkedin).
- Nada da API paga do X; nada de widgets.js.
- Validação de URL do próprio perfil, detecção de idioma com franc, visivel/destaque, e tolerância a falha de cada fonte, como na seção 7.
- Schemas zod para todos os JSON; `npm run check` valida.
- Scripts: "sync": "node scripts/sync.mjs"; "build" passa a rodar sync antes de astro build.
- Crie data/social/ com um exemplo de cada fonte (X e LinkedIn) usando URLs reais do meu perfil, se você conseguir encontrar alguma; se não, deixe TODO(luan).
- Remova os posts de exemplo da issue 1 quando houver dados reais.

Critérios de aceite: `npm run sync` roda sem erro e é idempotente (rodar duas vezes não muda nada); com a rede desligada, mantém os dados anteriores; o build usa os dados reais.
```

## 4. Painel /keystatic para escolher os posts do X e do LinkedIn

```
Repositório: luandeferreira/luansite.
Issue: "Painel /keystatic para escolher os posts do X e do LinkedIn". Se a issue não existir, crie com `gh issue create`. Trabalhe numa branch e abra um PR que feche a issue.

Leia SPEC.md seção 8.

Tarefas:
- Adicione Keystatic (@keystatic/core, @keystatic/astro, @astrojs/react, @astrojs/markdoc) com o adapter @astrojs/vercel. As páginas do site continuam pré-renderizadas; só /keystatic roda no servidor.
- Storage: GitHub (luandeferreira/luansite, main) em produção; local em desenvolvimento.
- Coleção "Posts sociais" em data/social/*.json com os campos e as validações da SPEC.
- Me guie pela criação do GitHub App no primeiro acesso e liste as variáveis KEYSTATIC_* e PUBLIC_KEYSTATIC_GITHUB_APP_SLUG que eu devo cadastrar na Vercel. Nenhum segredo no repositório.
- /keystatic com noindex (robots.txt e header X-Robots-Tag).

Critérios de aceite: em https://luandeferreira.tech/keystatic eu entro com o GitHub, adiciono um post do X, salvo, e depois do deploy ele aparece em Escritos com o texto vindo do oEmbed; marcar "visivel" como falso tira o post do site.
```

## 5. GitHub Actions: sincronização diária

```
Repositório: luandeferreira/luansite.
Issue: "GitHub Actions: sincronização diária". Se a issue não existir, crie com `gh issue create`. Trabalhe numa branch e abra um PR que feche a issue.

Leia SPEC.md seção 10.

Tarefas:
- .github/workflows/sync.yml com schedule "17 7 * * *" e workflow_dispatch; roda npm ci e npm run sync; commit e push só se data/ mudou.
- permissions: contents: write só nesse workflow; nenhum segredo extra.
- .github/dependabot.yml para npm e github-actions, semanal.

Critérios de aceite: uma execução manual do workflow conclui com sucesso; sem mudança nos dados, não gera commit.
```

## 6. Intro animada, animações e responsividade

```
Repositório: luandeferreira/luansite.
Issue: "Intro animada, animações e responsividade". Se a issue não existir, crie com `gh issue create`. Trabalhe numa branch e abra um PR que feche a issue.

Leia SPEC.md seções 5b e 5c. A referência funcional é docs/prototipo/index.html: abra no navegador, copie o comportamento e os tempos, e adapte o código aos componentes Astro do projeto.

Tarefas:
- Intro de abertura exatamente como na seção 5b (letras do nome, contador 000→100, linha de progresso, cortina subindo, entrada do topo), com "Pular intro", Esc, sessionStorage e respeito a prefers-reduced-motion.
- Todas as animações da seção 5b no restante do site, em CSS + JavaScript puro, sem bibliotecas; um único script pequeno com IntersectionObserver.
- Responsividade da seção 5c, incluindo o menu em tela cheia no mobile.
- A intro não pode piorar o carregamento: o conteúdo já está no HTML por baixo; nada de esconder o site até o JavaScript rodar (sem JS, o site aparece normal e sem intro).

Critérios de aceite: sem rolagem horizontal em 320, 390, 768, 820, 1024 e 1440px (anexe prints ao PR); intro roda uma vez por sessão e some com Esc; com movimento reduzido, nenhuma animação; Lighthouse performance ≥ 95 no mobile; nenhum erro no console.
```

## 7. Acabamento: SEO, segurança e analytics

```
Repositório: luandeferreira/luansite.
Issue: "Acabamento: SEO, segurança e analytics". Se a issue não existir, crie com `gh issue create`. Trabalhe numa branch e abra um PR que feche a issue.

Leia SPEC.md seção 11.

Tarefas:
- title/description por idioma, hreflang, sitemap, robots.txt e og:image 1200×630 gerada a partir do topo do site.
- Cabeçalhos de segurança no vercel.json (CSP sem unsafe-inline em scripts, nosniff, Referrer-Policy, Permissions-Policy).
- Vercel Web Analytics.
- Garanta que a CSP permite o script da intro e das animações (sem unsafe-inline: script em arquivo).
- Revise a interface contra as Web Interface Guidelines da Vercel e corrija o que faltar (foco visível, alt, contraste AA, alvos de toque ≥ 44px, prefers-reduced-motion).
- Rode Lighthouse (desktop e mobile) e anexe os resultados ao PR.

Critérios de aceite: Lighthouse ≥ 95 nas quatro categorias, desktop e mobile; nenhum erro no console; o painel continua funcionando com a CSP.
```
