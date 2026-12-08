export const lessons = [
  {
    slug: '2026-12-09-usando-bots-no-escritorio',
    title: 'Usando bots no escritório',
    date: '09/12/2026',
    isoDate: '2026-12-09',
    description: 'Muse, Grok Bot e Dots em uma conversa sobre missão, limites e revisão humana. Apresentação: A cadeira vazia.',
    tools: ['Muse', 'Grok Bot', 'Dots'],
    live: 'https://www.youtube.com/watch?v=9LoAPyq2rGw',
  },
  {
    slug: '2026-12-02-chatgpt-codex-sites',
    title: 'ChatGPT, Codex e ChatGPT Sites na prática',
    date: '02/12/2026',
    isoDate: '2026-12-02',
    description: 'Da conversa à ata revisável. Da regra ao orçamento que respeita o limite.',
    tools: ['ChatGPT', 'ChatGPT Sites', 'Codex'],
    live: 'https://www.youtube.com/watch?v=dDdMnKFySs8',
  },
  {
    slug: '2026-11-25-claude-e-claude-code',
    title: 'Claude e Claude Code na prática',
    date: '25/11/2026',
    isoDate: '2026-11-25',
    description: 'Contexto, documentos e execução. Prompts de teleprompter, manipulador de PDF e os 24 slides da aula.',
    tools: ['Claude', 'Claude Code'],
    live: 'https://www.youtube.com/watch?v=hNS_xCP6OCU',
  },
] as const;

// Keep the newest edition first. The home page always renders this edition.
export const currentLesson = lessons[0];
export type Lesson = (typeof lessons)[number];
