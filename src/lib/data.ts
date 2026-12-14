import { z } from 'zod';
import projectsRaw from '../../data/projects.json';
import publicationsRaw from '../../data/publications.json';
import feedRaw from '../../data/feed.json';
import {
  projectsSchema,
  publicationsSchema,
  feedSchema,
  type Post,
} from './schemas';

function parse<T extends z.ZodType>(name: string, schema: T, raw: unknown): z.infer<T> {
  const result = schema.safeParse(raw);
  if (!result.success) {
    throw new Error(`data/${name}.json inválido:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

export const projects = parse('projects', projectsSchema, projectsRaw);
export const publications = parse('publications', publicationsSchema, publicationsRaw);
const feed = parse('feed', feedSchema, feedRaw);

/** Mais recentes primeiro; sem data, mantém a ordem do arquivo. */
export const posts: Post[] = [...feed].sort((a, b) =>
  (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''),
);
