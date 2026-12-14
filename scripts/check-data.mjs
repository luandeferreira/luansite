// Valida data/*.json com os mesmos schemas do build. Uso: npm run check
import { readFileSync } from 'node:fs';
import { z } from 'zod';
import { projectsSchema, publicationsSchema, feedSchema } from '../src/lib/schemas.ts';

const files = [
  ['data/projects.json', projectsSchema],
  ['data/publications.json', publicationsSchema],
  ['data/feed.json', feedSchema],
];

let failed = false;
for (const [path, schema] of files) {
  const result = schema.safeParse(JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')));
  if (result.success) {
    console.log(`ok  ${path}`);
  } else {
    failed = true;
    console.error(`ERRO ${path}\n${z.prettifyError(result.error)}`);
  }
}
process.exit(failed ? 1 : 0);
