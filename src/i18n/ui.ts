import type { Lang } from '../lib/schemas';

export const languages: Lang[] = ['pt', 'en'];
export const sections = ['sobre', 'trajetoria', 'projetos', 'publicacoes', 'escritos', 'contato'] as const;

export const profiles = {
  github: 'https://github.com/luandeferreira',
  linkedin: 'https://www.linkedin.com/in/luandeferreira/',
  medium: 'https://medium.com/@lhferreirad',
  x: 'https://x.com/luandeferreira_',
};
export const email = 'contato@luandeferreira.tech';
export const fullName = 'Luan Henrique de Souza Ferreira';

export const ui = {
  pt: {
    htmlLang: 'pt-BR',
    title: 'Luan Ferreira · Engenharia de Software',
    description:
      'Site pessoal de Luan Ferreira: trajetória, projetos, publicações e textos. Engenharia de Software, UCB, Brasília.',
    skip: 'Ir para o conteúdo',
    menu: 'Menu',
    menuOpen: 'Abrir menu',
    menuClose: 'Fechar menu',
    langSwitch: 'Idioma',
    nav: { sobre: 'Sobre', trajetoria: 'Trajetória', projetos: 'Projetos', publicacoes: 'Publicações', escritos: 'Escritos', contato: 'Contato' },
    hero: {
      role: 'Engenharia de Software · UCB · Brasília',
      bio: 'Estudante de Engenharia de Software. Trabalho com pré-vendas e customer success e faço iniciação científica em machine learning. Interesses: cibersegurança, arquitetura de software e IA.',
      photoAlt: 'Retrato de Luan Ferreira',
      cv: 'Currículo (PDF)',
      cvFile: '/cv-pt.pdf',
      scroll: 'role',
    },
    intro: {
      label: 'Abertura',
      tagline: 'Engenharia de Software · Segurança · Arquitetura · IA',
      place: 'Brasília · DF',
      skip: 'Pular intro →',
    },
    stackLabel: 'Tecnologias',
    stack: ['Ruby on Rails', 'PHP', 'Laravel', 'Python', 'Machine Learning', 'Java', 'TypeScript', 'PostgreSQL', 'RabbitMQ', 'Cibersegurança', 'Arquitetura de software'],
    projects: { title: 'Projetos', all: 'Todos os repositórios no GitHub', view: 'Ver no GitHub' },
    publications: {
      title: 'Publicações',
      intro: 'Artigos e trabalhos acadêmicos, em português e em inglês.',
      filters: { all: 'Todas', pt: 'Português', en: 'English' },
      filterLabel: 'Filtrar por idioma',
      links: { abstract: 'Resumo', pdf: 'PDF', report: 'Relatório', notebook: 'Notebook', code: 'Código' },
    },
    writing: {
      title: 'Escritos',
      filters: { all: 'Tudo', linkedin: 'LinkedIn', medium: 'Medium', x: 'X' },
      filterLabel: 'Filtrar por origem',
      featured: 'artigo em destaque',
      read: 'Ler no',
      note: 'Posts do LinkedIn, Medium e X.',
      all: 'Ver todos',
      empty: 'Nenhum post ainda.',
      pageTitle: 'Escritos · Luan Ferreira',
      pageDescription: 'Todos os posts de Luan Ferreira no LinkedIn, Medium e X.',
      back: 'Voltar ao início',
    },
    contact: { title: 'Contato', xName: 'X (Twitter)' },
    footer: { rights: `© 2026 ${fullName} · Brasília, DF`, available: 'Disponível em' },
  },
  en: {
    htmlLang: 'en',
    title: 'Luan Ferreira · Software Engineering',
    description:
      'Personal site of Luan Ferreira: background, projects, publications and writing. Software Engineering, UCB, Brasília.',
    skip: 'Skip to content',
    menu: 'Menu',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    langSwitch: 'Language',
    nav: { sobre: 'About', trajetoria: 'Background', projetos: 'Projects', publicacoes: 'Publications', escritos: 'Writing', contato: 'Contact' },
    hero: {
      role: 'Software Engineering · UCB · Brasília',
      bio: 'Software Engineering student. I work in pre-sales and customer success and do undergraduate research in machine learning. Interests: cybersecurity, software architecture and AI.',
      photoAlt: 'Portrait of Luan Ferreira',
      cv: 'Résumé (PDF)',
      cvFile: '/cv-en.pdf',
      scroll: 'scroll',
    },
    intro: {
      label: 'Intro',
      tagline: 'Software Engineering · Security · Architecture · AI',
      place: 'Brasília · DF',
      skip: 'Skip intro →',
    },
    stackLabel: 'Technologies',
    stack: ['Ruby on Rails', 'PHP', 'Laravel', 'Python', 'Machine Learning', 'Java', 'TypeScript', 'PostgreSQL', 'RabbitMQ', 'Cybersecurity', 'Software architecture'],
    projects: { title: 'Projects', all: 'All repositories on GitHub', view: 'View on GitHub' },
    publications: {
      title: 'Publications',
      intro: 'Papers and academic work, in Portuguese and English.',
      filters: { all: 'All', pt: 'Português', en: 'English' },
      filterLabel: 'Filter by language',
      links: { abstract: 'Abstract', pdf: 'PDF', report: 'Report', notebook: 'Notebook', code: 'Code' },
    },
    writing: {
      title: 'Writing',
      filters: { all: 'All', linkedin: 'LinkedIn', medium: 'Medium', x: 'X' },
      filterLabel: 'Filter by source',
      featured: 'featured article',
      read: 'Read on',
      note: 'Posts from LinkedIn, Medium and X.',
      all: 'View all',
      empty: 'No posts yet.',
      pageTitle: 'Writing · Luan Ferreira',
      pageDescription: 'All posts by Luan Ferreira on LinkedIn, Medium and X.',
      back: 'Back to home',
    },
    contact: { title: 'Contact', xName: 'X (Twitter)' },
    footer: { rights: `© 2026 ${fullName} · Brasília, DF`, available: 'Available in' },
  },
} as const;

export function t(lang: Lang) {
  return ui[lang];
}
