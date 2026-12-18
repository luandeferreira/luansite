# data/social

Um arquivo `.json` por post do X ou do LinkedIn. O painel `/keystatic` (fase 4) cria estes arquivos; até lá, crie à mão. O `npm run sync` lê todos os `*.json` desta pasta.

Campos: `url`, `fonte` (`x` | `linkedin`), `idioma` (`pt` | `en`, opcional: sem ele o sync detecta), `titulo`, `resumo`, `data` (opcional), `visivel` (padrão `true`), `destaque` (padrão `false`).

Só são aceitos posts do próprio perfil:
- X: `https://x.com/luandeferreira_/status/<id>` (ou `twitter.com`)
- LinkedIn: `https://www.linkedin.com/posts/luandeferreira_...` ou `https://www.linkedin.com/feed/update/...`

## Exemplos

TODO(luan): ainda não há posts reais cadastrados. Cole a URL de um post seu em um arquivo como estes.

Exemplo de X: o texto e a data vêm do oEmbed no sync:

```json
{ "url": "https://x.com/luandeferreira_/status/<id>", "fonte": "x" }
```

Exemplo de LinkedIn: `titulo` e `resumo` são obrigatórios:

```json
{
  "url": "https://www.linkedin.com/posts/luandeferreira_<slug>",
  "fonte": "linkedin",
  "idioma": "pt",
  "titulo": "Título do post",
  "resumo": "Resumo em uma ou duas frases.",
  "data": "2026-01-01",
  "destaque": false
}
```
