// =====================================================================
//  A trilha de estudos: o que foi aprendido e ONDE foi aplicado de verdade.
//  Começou em março de 2026 só com HTML e CSS; hoje estes tópicos estão em
//  produção na Intranet SEDSODH, no OPI-RJ, na OPI API e no portfólio.
//  Dados puros, conferidos por conteudo.spec.ts.
// =====================================================================

export type Fase = 'fundamentos' | 'angular' | 'avancado' | 'back-end';
export type Situacao = 'aplicado' | 'estudando' | 'proximo';

export interface Topico {
  id: string;
  titulo: string;
  fase: Fase;
  situacao: Situacao;
  /** Onde o tópico foi usado de verdade (projeto real) */
  naPratica?: string;
}

export const FASES: { id: Fase; titulo: string; descricao: string }[] = [
  {
    id: 'fundamentos',
    titulo: 'Fundamentos',
    descricao: 'Terminal, Git, JavaScript e TypeScript: a base de tudo.',
  },
  {
    id: 'angular',
    titulo: 'Angular',
    descricao: 'Componentes, templates, serviços, rotas, formulários e HTTP.',
  },
  {
    id: 'avancado',
    titulo: 'Avançado',
    descricao: 'RxJS, signals, autenticação, testes e publicação.',
  },
  {
    id: 'back-end',
    titulo: 'Back-end e dados',
    descricao: 'O outro lado da API: servidor, banco e infraestrutura.',
  },
];

export const SITUACOES: Record<Situacao, string> = {
  aplicado: 'aplicado',
  estudando: 'estudando',
  proximo: 'próximo',
};

export const TRILHA: Topico[] = [
  // Fundamentos
  {
    id: 'terminal',
    titulo: 'Terminal e linha de comando',
    fase: 'fundamentos',
    situacao: 'aplicado',
    naPratica: 'PowerShell no Painel de Suporte TI',
  },
  {
    id: 'git',
    titulo: 'Git e controle de versão',
    fase: 'fundamentos',
    situacao: 'aplicado',
    naPratica: 'todos os projetos no GitHub',
  },
  {
    id: 'javascript',
    titulo: 'JavaScript essencial',
    fase: 'fundamentos',
    situacao: 'aplicado',
    naPratica: 'Painel de Suporte TI (Web Crypto)',
  },
  {
    id: 'typescript',
    titulo: 'TypeScript: tipos e interfaces',
    fase: 'fundamentos',
    situacao: 'aplicado',
    naPratica: 'Intranet SEDSODH, front e API',
  },

  // Angular
  {
    id: 'componentes',
    titulo: 'Componentes standalone',
    fase: 'angular',
    situacao: 'aplicado',
    naPratica: 'Intranet SEDSODH, portfólio, Vibe Coding',
  },
  { id: 'templates', titulo: 'Templates, @if e @for', fase: 'angular', situacao: 'aplicado' },
  { id: 'binding', titulo: 'Property e event binding', fase: 'angular', situacao: 'aplicado' },
  {
    id: 'servicos',
    titulo: 'Serviços e injeção de dependência',
    fase: 'angular',
    situacao: 'aplicado',
  },
  {
    id: 'rotas',
    titulo: 'Rotas, lazy loading e resolvers',
    fase: 'angular',
    situacao: 'aplicado',
    naPratica: 'Intranet SEDSODH (módulos por área)',
  },
  {
    id: 'http',
    titulo: 'HttpClient e APIs REST',
    fase: 'angular',
    situacao: 'aplicado',
    naPratica: 'SIME consumindo a OPI API',
  },
  {
    id: 'formularios',
    titulo: 'Formulários reativos e validação',
    fase: 'angular',
    situacao: 'aplicado',
    naPratica: 'chamados de TI na intranet',
  },
  {
    id: 'guards',
    titulo: 'Guards de rota',
    fase: 'angular',
    situacao: 'aplicado',
    naPratica: 'módulos liberados por grupo do Active Directory',
  },

  // Avançado
  {
    id: 'rxjs',
    titulo: 'RxJS e Observables',
    fase: 'avancado',
    situacao: 'aplicado',
    naPratica: 'busca com debounce, neste laboratório',
  },
  {
    id: 'signals',
    titulo: 'Signals, computed e linkedSignal',
    fase: 'avancado',
    situacao: 'aplicado',
    naPratica: 'tema e acessibilidade da família os.eti.br',
  },
  {
    id: 'jwt',
    titulo: 'Autenticação com JWT',
    fase: 'avancado',
    situacao: 'aplicado',
    naPratica: 'Intranet SEDSODH: login no AD + JWT (NestJS)',
  },
  {
    id: 'testes',
    titulo: 'Testes unitários (Vitest)',
    fase: 'avancado',
    situacao: 'aplicado',
    naPratica: 'testes de contrato no Vibe Coding e na OPI API',
  },
  {
    id: 'deploy',
    titulo: 'Deploy e CI/CD',
    fase: 'avancado',
    situacao: 'aplicado',
    naPratica: 'Vercel + GitHub Actions em todos os sites',
  },
  {
    id: 'acessibilidade',
    titulo: 'Acessibilidade (WCAG AA)',
    fase: 'avancado',
    situacao: 'aplicado',
    naPratica: 'menu de acessibilidade, axe sem violações',
  },

  // Back-end e dados
  {
    id: 'nestjs',
    titulo: 'NestJS',
    fase: 'back-end',
    situacao: 'aplicado',
    naPratica: 'API da Intranet SEDSODH',
  },
  {
    id: 'postgresql',
    titulo: 'PostgreSQL',
    fase: 'back-end',
    situacao: 'aplicado',
    naPratica: 'Intranet SEDSODH e OPI API (Supabase)',
  },
  {
    id: 'docker',
    titulo: 'Docker e Docker Compose',
    fase: 'back-end',
    situacao: 'aplicado',
    naPratica: 'servidor da intranet (Debian 13)',
  },
  {
    id: 'python',
    titulo: 'Python e FastAPI',
    fase: 'back-end',
    situacao: 'aplicado',
    naPratica: 'OPI API e coletores de dados públicos',
  },
  { id: 'ssr', titulo: 'Renderização no servidor (SSR)', fase: 'back-end', situacao: 'proximo' },
];
