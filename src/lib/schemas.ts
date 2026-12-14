import { z } from 'zod';

export const langSchema = z.enum(['pt', 'en']);
export type Lang = z.infer<typeof langSchema>;

const localized = z.object({ pt: z.string().min(1), en: z.string().min(1) });

export const projectSchema = z.object({
  repo: z.string().min(1),
  name: z.string().min(1),
  language: z.string().min(1),
  tag: localized,
  description: localized,
  url: z.url(),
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
      abstract: z.string().optional(),
      pdf: z.string().optional(),
      report: z.string().optional(),
      notebook: z.string().optional(),
      code: z.string().optional(),
    })
    .strict(),
});
export const publicationsSchema = z.array(publicationSchema);
export type Publication = z.infer<typeof publicationSchema>;

export const postSchema = z.object({
  id: z.string().min(1),
  source: z.enum(['medium', 'x', 'linkedin']),
  url: z.url(),
  title: z.string().min(1),
  excerpt: z.string().optional(),
  lang: langSchema,
  publishedAt: z.string().optional(),
  featured: z.boolean().default(false),
  example: z.boolean().optional(),
});
export const feedSchema = z.array(postSchema);
export type Post = z.infer<typeof postSchema>;
