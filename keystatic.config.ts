import { config, collection, fields } from '@keystatic/core';
import { X_URL, LINKEDIN_URL } from './src/lib/schemas';

// Produção: grava no GitHub (cada save vira commit na main → deploy da Vercel).
// Desenvolvimento: grava direto nos arquivos locais.
const storage = import.meta.env.PROD
  ? ({ kind: 'github', repo: { owner: 'luandeferreira', name: 'luansite' } } as const)
  : ({ kind: 'local' } as const);

const profileUrl = new RegExp(`(${X_URL.source})|(${LINKEDIN_URL.source})`, 'i');

export default config({
  storage,
  ui: { brand: { name: 'luandeferreira.tech' } },
  collections: {
    social: collection({
      label: 'Posts sociais',
      path: 'data/social/*',
      format: 'json',
      slugField: 'nome',
      schema: {
        nome: fields.slug({
          name: {
            label: 'Identificador',
            description: 'Nome do arquivo (ex.: x-2026-01-lancamento). Não aparece no site.',
          },
        }),
        url: fields.text({
          label: 'URL do post',
          description:
            'X: https://x.com/luandeferreira_/status/<id> · LinkedIn: https://www.linkedin.com/posts/luandeferreira_... ou /feed/update/...',
          validation: {
            isRequired: true,
            pattern: {
              regex: profileUrl,
              message: 'Só posts do próprio perfil: x.com/luandeferreira_/status/... ou linkedin.com/posts/luandeferreira_... (ou /feed/update/...).',
            },
          },
        }),
        fonte: fields.select({
          label: 'Rede',
          options: [
            { label: 'X', value: 'x' },
            { label: 'LinkedIn', value: 'linkedin' },
          ],
          defaultValue: 'x',
        }),
        idioma: fields.select({
          label: 'Idioma',
          description: 'Automático: o sync detecta pelo texto.',
          options: [
            { label: 'Automático', value: 'auto' },
            { label: 'Português', value: 'pt' },
            { label: 'English', value: 'en' },
          ],
          defaultValue: 'auto',
        }),
        titulo: fields.text({
          label: 'Título',
          description: 'Obrigatório no LinkedIn. No X, vazio = texto do post (vem do oEmbed no sync).',
        }),
        resumo: fields.text({
          label: 'Resumo',
          description: 'Obrigatório no LinkedIn. Uma ou duas frases.',
          multiline: true,
        }),
        data: fields.date({ label: 'Data', description: 'Opcional. No X, vem do oEmbed se ficar vazia.' }),
        visivel: fields.checkbox({
          label: 'Visível',
          description: 'Desmarque para tirar o post do site.',
          defaultValue: true,
        }),
        destaque: fields.checkbox({
          label: 'Destaque',
          description: 'Cartão grande em Escritos. Só um; se houver vários, vale o mais recente.',
          defaultValue: false,
        }),
      },
    }),
  },
});
