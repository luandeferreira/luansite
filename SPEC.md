# Spec — luandeferreira.tech

Site pessoal de Luan Henrique de Souza Ferreira: trajetória, projetos, publicações e posts (Medium, LinkedIn, X), em português e inglês. Site estático, sem servidor próprio e sem banco de dados, hospedado de graça na Vercel.

- Repositório: `luandeferreira/luansite` (pasta local: `~/dev/luansite`, no WSL Debian)
- Domínio: `luandeferreira.tech` (registrado na name.com)
- Design: arquivo Figma **"Site pessoal"**, página **"Site pessoal — Desktop"**, frame **"Luan Ferreira — Home · Desktop 1440"**. Lido pelo MCP **Figwright** (não usar o MCP oficial do Figma). Capturas em `docs/design/`.
- Como trabalhar: um prompt de `PROMPTS.md` por vez, cada um é uma issue e um PR.

---

## 1. Antes de começar (feito pelo Luan, uma vez)

```bash
# no WSL (Debian)
sudo apt update && sudo apt install -y git curl
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash - && sudo apt install -y nodejs   # Node 22 LTS
sudo apt install -y gh                     # GitHub CLI (ou siga cli.github.com se o pacote não existir)
npm i -g vercel                            # Vercel CLI

gh auth login                              # login no GitHub (navegador)
vercel login                               # login na Vercel (navegador)

cd ~/dev/luansite
claude                                     # abre o Claude Code nesta pasta
```

- Figma aberto com o arquivo "Site pessoal" e o plugin Figwright rodando enquanto o Claude Code implementa o layout.
- Arquivos que o Luan coloca na raiz da pasta:
  - `foto.jpg` — retrato com o rosto ocupando boa parte do quadro (a `foto-original.png` atual é provisória: rosto pequeno, fundo chamativo).
  - `cv-pt.pdf` e `cv-en.pdf`.
- E-mail `contato@luandeferreira.tech`: criar um redirecionamento no painel da name.com, ou trocar pelo e-mail que já usa.

## 2. Perfis

| Rede | URL |
| --- | --- |
| GitHub | https://github.com/luandeferreira |
| LinkedIn | https://www.linkedin.com/in/luandeferreira/ |
| Medium | https://medium.com/@lhferreirad (feed: https://medium.com/feed/@lhferreirad) |
| X | https://x.com/luandeferreira_ |

## 3. Stack

| Parte | Escolha |
| --- | --- |
| Framework | Astro (última versão estável), TypeScript |
| Saída | Estática; só as rotas do painel `/keystatic` rodam no servidor (adapter `@astrojs/vercel`) |
| Estilo | CSS puro com variáveis (tokens abaixo); sem framework de UI |
| Idiomas | i18n nativo do Astro: `/pt` (padrão) e `/en`; `/` redireciona para `/pt` |
| Conteúdo | Markdown + JSON versionados no repositório |
| Painel | Keystatic em modo GitHub (`/keystatic`) |
| Sincronização | `scripts/sync.mjs` (Node) rodado diariamente pelo GitHub Actions |
| Hospedagem | Vercel, plano Hobby |
| Analytics | Vercel Web Analytics (sem cookies) |

Comandos de criação (o Claude Code roda na issue 1):

```bash
npm create astro@latest . -- --template minimal --typescript strict --install --git --no-houston
npx astro add sitemap
npm i franc fast-xml-parser zod
```

## 4. Design (tokens extraídos do Figma)

| Token | Valor | Uso |
| --- | --- | --- |
| `--bg` | `#F3F0E8` | Fundo da página (topo, Projetos, Contato) |
| `--surface` | `#FBF9F4` | Fundo alternado (Trajetória, Publicações) e cartões |
| `--ink` | `#121417` | Texto principal, botões |
| `--muted` | `#5E6168` | Texto secundário |
| `--line` | `#DAD5C9` | Divisórias e bordas |
| `--accent` | `#1E6B4F` | Rótulos, instituição na trajetória |
| `--dark` | `#101214` | Fundo da seção Escritos e do topo dos cartões de projeto |
| `--dark-card` | `#1A1C1F` | Cartões da seção Escritos |
| `--dark-line` | `#2E3033` | Bordas na seção escura |
| `--dark-text` | `#ECE9E1` | Texto na seção escura |
| `--dark-muted` | `#999994` | Texto secundário na seção escura |

Tipografia (Google Fonts, auto-hospedadas com `@fontsource`):

| Papel | Fonte | Tamanho em 1440px |
| --- | --- | --- |
| Nome (topo) | Instrument Serif 400 | 64px, letter-spacing −1.5% |
| Títulos de seção | Instrument Serif 400 | 44px |
| Títulos de item (trajetória, publicações) | Instrument Serif 400 | 30px |
| Título do post em destaque | Instrument Serif 400 | 44px |
| Texto | Inter 400 | 15–17px, line-height 150–160% |
| Títulos de cartão | Inter 600 | 19–22px |
| Rótulos, metadados, repositórios | JetBrains Mono 400/500 | 11–14px |

Grade: conteúdo com 1200px de largura máxima (margem de 120px em 1440px), seções com 112px de respiro vertical, raio de 16px nos cartões, chips com raio total.

Tom: sóbrio e informativo. Sem frases de marketing, sem "vamos conversar", sem chamadas exageradas. Só fatos.

Responsivo: o Figma tem só a versão desktop; as regras por largura estão na seção 5c, e o protótipo em `docs/prototipo/` mostra o resultado esperado.

## 5. Estrutura da página (ordem)

1. **Menu:** monograma "LF" + "Luan Ferreira"; links Sobre, Trajetória, Projetos, Publicações, Escritos, Contato; seletor PT/EN.
2. **Topo (centralizado):** foto circular 200px, nome, linha mono "Engenharia de Software · UCB · Brasília", frase de apresentação, links GitHub · LinkedIn · Medium · X · Currículo (PDF).
3. **Trajetória:** linhas com rótulo (FORMAÇÃO, TRABALHO, GRADUAÇÃO, PESQUISA, MERCADO), título, instituição e descrição. Os anos de cada etapa ainda faltam: o Luan informa.
4. **Projetos:** grade 3×2 de cartões (topo escuro com `luandeferreira / repo` e linguagem; corpo com rótulo, nome, descrição e "Ver no GitHub"). Link para todos os repositórios.
5. **Publicações:** coluna de introdução com filtro Todas / Português / English; lista com selo PT/EN, metadados, título e links (Resumo, PDF, Código...).
6. **Escritos (fundo escuro):** filtros Tudo / LinkedIn / Medium / X; um post em destaque grande + até 4 cartões; ícone real de cada rede; link "Ver todos" para `/pt/escritos`.
7. **Contato:** e-mail e botões das redes; rodapé com © e nome completo · Brasília, DF.

A captura `docs/design/06-contato.png` ainda mostra o e-mail antigo (`luanferreira.me`); o correto é `contato@luandeferreira.tech`.

Textos atuais (PT) estão nas capturas em `docs/design/`. A versão EN é tradução fiel, no mesmo tom; o Luan revisa no PR.

## 5b. Animação e intro

Referência funcional: `docs/prototipo/index.html` (abra no navegador). Implementar igual, em CSS + JavaScript puro (sem GSAP, sem bibliotecas de animação).

**Intro de abertura (≈2,5 s, só na primeira visita da sessão):**
1. Tela cheia em `--dark`. Cantos superiores em mono: `luandeferreira.tech` e `Brasília · DF`.
2. "Luan Ferreira" em Instrument Serif gigante (clamp 56–180px): cada letra sobe de dentro de uma máscara, com 45ms de diferença entre letras.
3. Linha "Engenharia de Software · Segurança · Arquitetura · IA" aparece em fade aos 1 s.
4. Contador mono 000 → 100 em 1,7 s (easing de saída cúbica) e uma linha de progresso que acompanha.
5. A tela sai como uma cortina subindo (`clip-path: inset(0 0 100% 0)`, 1,1 s, `cubic-bezier(.76,0,.24,1)`), e o topo do site entra: a foto abre em círculo (clip-path) com zoom de 1,25 → 1, o nome sobe palavra por palavra, e o resto aparece em sequência.
- Botão "Pular intro →" e tecla Esc encerram na hora. `sessionStorage` evita repetir a intro na mesma sessão (envolto em try/catch). Rolagem travada durante a intro.
- Com `prefers-reduced-motion: reduce`, não há intro nem animação: tudo aparece direto.
- A intro não pode atrasar o conteúdo: o HTML do site já está na página por baixo, e nada depende do fim da animação para carregar.

**No resto do site:**
- Títulos de seção revelados palavra por palavra ao entrar na tela (máscara + translateY).
- Elementos entram com fade + 24px de subida, em sequência (`--d` de atraso), uma vez só (IntersectionObserver com `unobserve`).
- Trajetória: a linha divisória de cada etapa se desenha da esquerda para a direita.
- Faixa de tecnologias em movimento contínuo entre o topo e a Trajetória (pausa ao passar o mouse; parada com movimento reduzido).
- Cartões de projeto: sobem 4px no hover, brilho radial que segue o mouse no topo escuro, cursor "_" piscando após o nome do repositório, seta do link desliza.
- Links: sublinhado que se recolhe e volta no hover.
- Filtros (Publicações e Escritos): pílula de fundo que desliza até o filtro escolhido; itens saem com fade e escala.
- Seletor PT/EN: pílula deslizante.
- Menu: some ao rolar para baixo, volta ao rolar para cima, ganha fundo com desfoque depois de 20px; link da seção atual sublinhado.
- Mobile: o menu abre em tela cheia com um círculo que cresce a partir do botão, e os links entram em sequência.
- Indicador "role" com uma linha que escorre, no pé do topo.
- Só `transform`, `opacity` e `clip-path` são animados (nada de animar `width`, `top` ou sombras pesadas em loop).

## 5c. Responsividade

| Largura | Regras |
| --- | --- |
| ≥ 1200px | Layout do Figma (conteúdo 1200px) |
| 900–1199px | Mesma estrutura, conteúdo em 100% − 48px |
| 600–899px | Menu vira botão; Projetos em 2 colunas; Trajetória, Publicações e Escritos em 1 coluna |
| < 600px | Tudo em 1 coluna; Escritos em 1 coluna; botões e alvos de toque ≥ 44px |

- Tipografia fluida com `clamp()`, sem quebra de palavra nem rolagem horizontal até 320px.
- `100svh` no topo (não `100vh`), para não pular no navegador do celular.
- Testar em 1440, 1024, 820, 768, 390 e 320px.

## 6. Dados

```
data/
  projects.json        # gerado pelo sync (repos com tópico "portfolio") + descrições PT/EN manuais preservadas
  publications.json    # manual
  social/*.json        # um arquivo por post do X ou LinkedIn, criado pelo painel /keystatic
  feed.json            # gerado pelo sync: Medium + X + LinkedIn, ordenado por data
src/content/pt/*.md    # trajetória e textos fixos
src/content/en/*.md
public/cv-pt.pdf, public/cv-en.pdf, public/foto.jpg
```

| Registro | Campos |
| --- | --- |
| Post (feed.json) | `id`, `source` (medium \| x \| linkedin), `url`, `title`, `excerpt`, `lang` (pt \| en), `publishedAt`, `featured` |
| Post social (painel) | `url`, `fonte` (x \| linkedin), `idioma`, `titulo`, `resumo`, `data`, `visivel` (padrão true), `destaque` |
| Projeto | `repo`, `name`, `language`, `tag`, `description: {pt, en}`, `url` |
| Publicação | `title`, `lang`, `venue`, `year`, `status`, `links: {abstract?, pdf?, report?, notebook?, code?}` |

Validar todos os JSON com `zod` no build: um arquivo inválido quebra o build com mensagem clara.

Posts e publicações não são traduzidos: aparecem nas duas versões com o selo do idioma original, e o filtro mostra PT, EN ou todos.

## 7. Sincronização (`scripts/sync.mjs`)

| Fonte | Como | Chave |
| --- | --- | --- |
| GitHub | REST `GET /users/luandeferreira/repos`, filtra tópico `portfolio` | `GITHUB_TOKEN` opcional |
| Medium | RSS `https://medium.com/feed/@lhferreirad` | nenhuma |
| X | Para cada `data/social/*.json` com `fonte: x`: `https://publish.twitter.com/oembed?url=<url>&omit_script=true` → texto e data | nenhuma |
| LinkedIn | Lê `data/social/*.json` com `fonte: linkedin` (título e resumo digitados) | nenhuma |

Regras:
- **Não usar a API paga do X.** O site nunca carrega `widgets.js` do X: o texto do oEmbed é salvo e o cartão é próprio.
- Só aceitar posts do próprio perfil: X em `x.com/luandeferreira_/status/...` ou `twitter.com/luandeferreira_/status/...`; LinkedIn em `linkedin.com/posts/luandeferreira_...` ou `linkedin.com/feed/update/...`.
- Idioma: se `lang`/`idioma` não vier preenchido, detectar com `franc` (pt ou en); valor preenchido à mão nunca é sobrescrito.
- `visivel: false` não entra no feed; `destaque: true` vai para o cartão grande (no máximo um; se houver vários, o mais recente).
- Se uma fonte falhar, manter os dados anteriores dela e registrar um aviso; o script nunca apaga dados por causa de erro de rede.
- Rodar localmente: `npm run sync`.

## 8. Painel `/keystatic`

- Keystatic em modo GitHub apontando para `luandeferreira/luansite`, branch `main`; modo local em desenvolvimento.
- Coleção "Posts sociais" → `data/social/*.json` com os campos da seção 6 e as validações de URL da seção 7. No LinkedIn, `titulo` e `resumo` são obrigatórios.
- Salvar no painel = commit no repositório → deploy da Vercel. O feed só atualiza com o texto do X depois que o sync roda; por isso o build também roda `npm run sync` antes de `astro build`.
- Primeiro acesso: o Keystatic guia a criação de um GitHub App (permissão Contents: read/write). As variáveis `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET` e `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` vão para a Vercel (Settings → Environment Variables), nunca para o repositório.
- `/keystatic` com `noindex` (robots.txt e header `X-Robots-Tag`).

## 9. Deploy e domínio

```bash
vercel link                                   # liga a pasta ao projeto na Vercel
vercel git connect                            # deploy automático a cada push na main
vercel domains add luandeferreira.tech
vercel domains add www.luandeferreira.tech
vercel domains inspect luandeferreira.tech    # mostra os registros de DNS exigidos
```

- O DNS fica na name.com e quem cria os registros é o Luan. O Claude Code mostra a tabela (tipo, host, valor) **exatamente** como a Vercel retornar e espera a confirmação.
- `www` redireciona para o domínio sem www; `/` redireciona para `/pt`.

## 10. Agendamento

- `.github/workflows/sync.yml`: `schedule` diário às `17 7 * * *` (UTC) + `workflow_dispatch`.
- Roda `npm ci && npm run sync`; se `data/` mudou, faz commit `chore(data): sync diário` e push (dispara o deploy).
- Permissões: `contents: write` só nesse workflow. Nenhum segredo além do `GITHUB_TOKEN` padrão.
- Dependabot para `npm` e `github-actions`, semanal.

## 11. Segurança, SEO e qualidade

- Cabeçalhos no `vercel.json`: `Content-Security-Policy` (sem `unsafe-inline` em scripts), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` restritiva.
- Links externos com `rel="noopener noreferrer"`.
- `<html lang>` correto por rota, `hreflang` entre `/pt` e `/en`, `title` e `description` por idioma, sitemap, `robots.txt`, imagem `og:image` 1200×630.
- Acessibilidade: foco visível, `alt` em imagens, contraste AA, alvos de toque ≥ 44px, `prefers-reduced-motion` respeitado.
- Revisar contra as Web Interface Guidelines da Vercel antes de fechar a última issue.
- Meta: Lighthouse ≥ 95 em performance, acessibilidade, boas práticas e SEO, desktop e mobile.

## 12. Issues (ordem)

| # | Issue | Depende de |
| --- | --- | --- |
| 1 | Base do site: Astro, PT/EN e layout do Figma | — |
| 2 | Deploy na Vercel com o domínio luandeferreira.tech | 1 |
| 3 | Script de sincronização: GitHub, Medium, X e LinkedIn | 1 |
| 4 | Painel /keystatic para escolher os posts do X e do LinkedIn | 2, 3 |
| 5 | GitHub Actions: sincronização diária | 3 |
| 6 | Intro animada, animações e responsividade | 1 |
| 7 | Acabamento: SEO, segurança e analytics | 1–6 |

Os prompts prontos estão em `PROMPTS.md`.

## 13. Pendências do Luan

- [ ] Foto nova (`foto.jpg`) e currículos (`cv-pt.pdf`, `cv-en.pdf`).
- [ ] Anos de cada etapa da trajetória.
- [ ] Marcar com o tópico `portfolio` os repositórios que devem aparecer.
- [ ] Revisar os textos em inglês no PR da issue 1.
- [ ] Criar os registros de DNS na name.com (issue 2) e o e-mail/redirecionamento.
- [ ] Autorizar o GitHub App do Keystatic (issue 4) e cadastrar as variáveis na Vercel.
- [ ] Atualizar o plugin Figwright para a versão mais recente.
