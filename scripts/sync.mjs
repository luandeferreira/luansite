// Sincroniza data/projects.json e data/feed.json. Uso: npm run sync
// Regras (SPEC seção 7): sem API paga do X, sem widgets.js; só posts do próprio perfil;
// se uma fonte falhar, mantém os dados anteriores dela; nunca apaga dados por erro de rede.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { XMLParser } from 'fast-xml-parser';
import { franc } from 'franc';
import { z } from 'zod';
import { projectsSchema, feedSchema, socialSchema } from '../src/lib/schemas.ts';

const root = new URL('../', import.meta.url);
const file = (p) => new URL(p, root);
const GITHUB_USER = 'luandeferreira';
const MEDIUM_FEED = 'https://medium.com/feed/@lhferreirad';
const TIMEOUT_MS = 15000;
const warnings = [];
const warn = (msg) => {
  warnings.push(msg);
  console.warn(`aviso: ${msg}`);
};

function readJson(path, fallback) {
  const url = file(path);
  return existsSync(url) ? JSON.parse(readFileSync(url, 'utf8')) : fallback;
}
function writeJson(path, value) {
  const text = JSON.stringify(value, null, 2) + '\n';
  const url = file(path);
  if (existsSync(url) && readFileSync(url, 'utf8') === text) return false;
  writeFileSync(url, text);
  return true;
}

async function fetchText(url, headers = {}) {
  const res = await fetch(url, {
    headers: { 'user-agent': 'luansite-sync', ...headers },
    redirect: 'follow',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} em ${url}`);
  return res.text();
}

const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
const stripTags = (html) => decode(html.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' '));
const clean = (s) => s.replace(/\s+/g, ' ').trim();
const truncate = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…');

/** Idioma: valor preenchido à mão nunca é sobrescrito; senão franc (pt ou en). */
function detectLang(text, given) {
  if (given === 'pt' || given === 'en') return given;
  const code = franc(text, { only: ['por', 'eng'], minLength: 10 });
  return code === 'eng' ? 'en' : 'pt';
}

const toIso = (d) => {
  const t = new Date(d);
  return Number.isNaN(t.getTime()) ? undefined : t.toISOString();
};

// ---------- GitHub ----------
async function syncProjects() {
  const previous = projectsSchema.parse(readJson('data/projects.json', []));
  const headers = { accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  let repos;
  try {
    repos = JSON.parse(
      await fetchText(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=full_name`, headers),
    );
    if (!Array.isArray(repos)) throw new Error('resposta inesperada da API do GitHub');
  } catch (e) {
    warn(`GitHub falhou (${e.message}); mantendo projects.json anterior.`);
    return previous;
  }

  const selected = repos.filter((r) => !r.fork && (r.topics ?? []).includes('portfolio'));
  if (selected.length === 0) {
    warn('nenhum repositório com o tópico "portfolio"; mantendo projects.json anterior.');
    return previous;
  }

  const byRepo = new Map(previous.map((p) => [p.repo, p]));
  const result = selected
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((r) => {
      const old = byRepo.get(r.name);
      const fallbackDesc = r.description ?? '';
      return {
        repo: r.name,
        name: old?.name ?? r.name,
        language: r.language ?? old?.language ?? 'Other',
        // Rótulo e descrições PT/EN são manuais e preservados.
        tag: old?.tag ?? { pt: 'PROJETO', en: 'PROJECT' },
        description: old?.description ?? { pt: fallbackDesc || 'TODO(luan)', en: fallbackDesc || 'TODO(luan)' },
        url: r.html_url,
      };
    });
  for (const p of result) {
    if (!byRepo.has(p.repo)) warn(`projeto novo "${p.repo}": revise tag e descrições PT/EN (TODO(luan)).`);
  }
  return projectsSchema.parse(result);
}

// ---------- Medium ----------
async function fetchMedium() {
  const xml = await fetchText(MEDIUM_FEED);
  const parsed = new XMLParser({ ignoreAttributes: true }).parse(xml);
  let items = parsed?.rss?.channel?.item ?? [];
  if (!Array.isArray(items)) items = [items];
  return items.map((item) => {
    const html = String(item['content:encoded'] ?? '');
    const title = clean(decode(String(item.title ?? '')));
    const link = String(item.link).split('?')[0];
    const body = clean(stripTags(html.replace(/<figure[\s\S]*?<\/figure>/gi, '').replace(/<h[1-3][^>]*>.*?<\/h[1-3]>/is, '')));
    return {
      id: `medium-${String(item.guid?.['#text'] ?? item.guid ?? link).split('/').pop()}`,
      source: 'medium',
      url: link,
      title,
      excerpt: truncate(body, 180) || undefined,
      lang: detectLang(`${title}. ${body}`),
      publishedAt: toIso(item.pubDate),
      featured: false,
    };
  });
}

// ---------- X (oEmbed, sem API paga e sem widgets.js) ----------
async function fetchX(entry, id) {
  const url = `https://publish.twitter.com/oembed?url=${encodeURIComponent(entry.url)}&omit_script=true`;
  const data = JSON.parse(await fetchText(url));
  const html = String(data.html ?? '');
  const p = html.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
  if (!p) throw new Error('oEmbed sem texto');
  const text = clean(stripTags(p[1]));
  const dateText = html.match(/<a [^>]*>([^<]+)<\/a>\s*<\/blockquote>/i)?.[1];
  const title = entry.titulo ?? text;
  return {
    id,
    source: 'x',
    url: entry.url.replace(/\?.*$/, ''),
    title,
    excerpt: entry.resumo ?? undefined,
    lang: detectLang(text, entry.idioma),
    publishedAt: entry.data ? toIso(entry.data) : dateText ? toIso(`${dateText} 12:00 UTC`) : undefined,
    featured: false,
  };
}

// ---------- Posts sociais (painel) ----------
function readSocial() {
  const dir = file('data/social/');
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => {
      const raw = JSON.parse(readFileSync(new URL(f, dir), 'utf8'));
      const r = socialSchema.safeParse(raw);
      if (!r.success) {
        throw new Error(`data/social/${f} inválido:\n${z.prettifyError(r.error)}`);
      }
      return { id: f.replace(/\.json$/, ''), ...r.data };
    });
}

async function syncFeed() {
  const previous = feedSchema.parse(readJson('data/feed.json', []));
  const previousReal = previous.filter((p) => !p.example);
  const keep = (source) => previousReal.filter((p) => p.source === source);

  const social = readSocial().filter((s) => s.visivel);
  const posts = [];

  // Medium
  try {
    posts.push(...(await fetchMedium()));
  } catch (e) {
    warn(`Medium falhou (${e.message}); mantendo posts anteriores.`);
    posts.push(...keep('medium'));
  }

  // X
  const xEntries = social.filter((s) => s.fonte === 'x');
  const prevById = new Map(previousReal.map((p) => [p.id, p]));
  for (const entry of xEntries) {
    const id = `x-${entry.id}`;
    try {
      posts.push({ ...(await fetchX(entry, id)), _destaque: entry.destaque });
    } catch (e) {
      const old = prevById.get(id);
      warn(`X falhou para ${entry.url} (${e.message}); ${old ? 'mantendo o anterior' : 'post fora do feed por enquanto'}.`);
      if (old) posts.push({ ...old, _destaque: entry.destaque });
    }
  }
  // Se um post do X foi tornado invisível, ele simplesmente não está em xEntries.

  // LinkedIn (título e resumo digitados)
  for (const entry of social.filter((s) => s.fonte === 'linkedin')) {
    posts.push({
      id: `linkedin-${entry.id}`,
      source: 'linkedin',
      url: entry.url,
      title: entry.titulo,
      excerpt: entry.resumo,
      lang: detectLang(`${entry.titulo}. ${entry.resumo}`, entry.idioma),
      publishedAt: entry.data ? toIso(entry.data) : undefined,
      featured: false,
      _destaque: entry.destaque,
    });
  }

  // Sem nenhum post real, mantém os exemplos para o layout não ficar vazio.
  if (posts.length === 0) return previous;

  // Ordem: mais recentes primeiro; sem data, ao final, em ordem estável.
  posts.sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? '') || a.id.localeCompare(b.id));

  // Destaque: no máximo um; entre vários, o mais recente.
  const featured = posts.find((p) => p._destaque);
  const out = posts.map(({ _destaque, ...p }) => {
    const post = { ...p, featured: p === featured || (p.id === featured?.id) };
    return Object.fromEntries(Object.entries(post).filter(([, v]) => v !== undefined));
  });
  return feedSchema.parse(out);
}

async function main() {
  const projects = await syncProjects();
  const feed = await syncFeed();
  const changed = [writeJson('data/projects.json', projects) && 'projects.json', writeJson('data/feed.json', feed) && 'feed.json'].filter(Boolean);
  console.log(
    `sync: ${projects.length} projetos, ${feed.length} posts; ${changed.length ? `atualizado: ${changed.join(', ')}` : 'sem mudanças'}${warnings.length ? `; ${warnings.length} aviso(s)` : ''}.`,
  );
}

main().catch((e) => {
  console.error(`sync: erro\n${e.message}`);
  process.exit(1);
});
