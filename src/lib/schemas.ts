import { z } from 'zod';

/** Só https: um feed comprometido não consegue injetar javascript:, data: ou http:. */
const httpsUrl = z.url({ protocol: /^https$/ });
/** Link de publicação: https, caminho do próprio site (/x.pdf) ou âncora (#x). */
const safeLink = z.string().regex(/^(https:\/\/|\/|#)/, 'use https://, um caminho / ou uma âncora #');

export const langSchema = z.enum(['pt', 'en']);
export type Lang = z.infer<typeof langSchema>;

const localized = z.object({ pt: z.string().min(1), en: z.string().min(1) });

export const projectSchema = z.object({
  repo: z.string().min(1),
  name: z.string().min(1),
  language: z.string().min(1),
  tag: localized,
  description: localized,
  url: httpsUrl,
});
export const projectsSchema = z.array(projectSchema);
export type Project = z.infer<typeof projectSchema>;

export const publicationSchema = z.object({
  title: z.string().min(1),
  lang: langSchema,
  venue: localized,
  year: z.number().int().optional(),
  status: z.enum(['in-progress', 'published']).optional(),
  links: z
    .object({
      abstract: safeLink.optional(),
      pdf: safeLink.optional(),
      report: safeLink.optional(),
      notebook: safeLink.optional(),
      code: safeLink.optional(),
    })
    .strict(),
});
export const publicationsSchema = z.array(publicationSchema);
export type Publication = z.infer<typeof publicationSchema>;

export const postSchema = z.object({
  id: z.string().min(1),
  source: z.enum(['medium', 'x', 'linkedin']),
  url: httpsUrl,
  title: z.string().min(1),
  excerpt: z.string().optional(),
  lang: langSchema,
  publishedAt: z.string().optional(),
  featured: z.boolean().default(false),
  example: z.boolean().optional(),
});
export const feedSchema = z.array(postSchema);
export type Post = z.infer<typeof postSchema>;

/** Post social criado pelo painel (data/social/*.json). */
export const X_URL = /^https:\/\/(x|twitter)\.com\/luandeferreira_\/status\/\d+/i;
export const LINKEDIN_URL =
  /^https:\/\/(www\.)?linkedin\.com\/(posts\/luandeferreira_|feed\/update\/)/i;

/** O painel grava "", null ou "auto" para campos opcionais vazios: tudo isso vira "não preenchido". */
const blank = (v: unknown) => (v === '' || v === null || v === 'auto' ? undefined : v);

export const socialSchema = z
  .object({
    url: httpsUrl,
    fonte: z.enum(['x', 'linkedin']),
    idioma: z.preprocess(blank, langSchema.optional()),
    titulo: z.preprocess(blank, z.string().optional()),
    resumo: z.preprocess(blank, z.string().optional()),
    data: z.preprocess(blank, z.string().optional()),
    visivel: z.boolean().default(true),
    destaque: z.boolean().default(false),
  })
  .superRefine((v, ctx) => {
    if (v.fonte === 'x' && !X_URL.test(v.url)) {
      ctx.addIssue({ code: 'custom', path: ['url'], message: 'URL do X deve ser x.com/luandeferreira_/status/...' });
    }
    if (v.fonte === 'linkedin') {
      if (!LINKEDIN_URL.test(v.url)) {
        ctx.addIssue({ code: 'custom', path: ['url'], message: 'URL do LinkedIn deve ser linkedin.com/posts/luandeferreira_... ou /feed/update/...' });
      }
      if (!v.titulo) ctx.addIssue({ code: 'custom', path: ['titulo'], message: 'titulo é obrigatório no LinkedIn' });
      if (!v.resumo) ctx.addIssue({ code: 'custom', path: ['resumo'], message: 'resumo é obrigatório no LinkedIn' });
    }
  });
export type Social = z.infer<typeof socialSchema>;
