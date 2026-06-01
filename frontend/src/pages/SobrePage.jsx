import { motion } from 'framer-motion'

const TECNOLOGIAS = [
  {
    grupo: 'Frontend',
    color: 'brand-cyan',
    items: [
      { nome: 'React 18', desc: 'Biblioteca de UI com hooks e context' },
      { nome: 'Vite', desc: 'Build tool ultrarrápido' },
      { nome: 'TailwindCSS', desc: 'Estilização utilitária' },
      { nome: 'React Flow (@xyflow)', desc: 'Visualização de grafos interativos' },
      { nome: 'Framer Motion', desc: 'Animações declarativas' },
      { nome: 'Recharts', desc: 'Gráficos e visualizações de dados' },
      { nome: 'Axios', desc: 'Cliente HTTP para integração com API' },
    ],
  },
  {
    grupo: 'Backend',
    color: 'brand-teal',
    items: [
      { nome: 'Spring Boot 3', desc: 'Framework Java para APIs REST' },
      { nome: 'Spring Data JPA', desc: 'Persistência com banco de dados' },
      { nome: 'H2 Database', desc: 'Banco em memória para desenvolvimento' },
      { nome: 'Flyway', desc: 'Migrações de esquema do banco' },
      { nome: 'Maven', desc: 'Gerenciamento de dependências' },
    ],
  },
]

const FUNCIONALIDADES = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <circle cx="5" cy="12" r="2.5" /><circle cx="19" cy="6" r="2.5" /><circle cx="19" cy="18" r="2.5" />
        <line x1="7.5" y1="11" x2="16.5" y2="7" /><line x1="7.5" y1="13" x2="16.5" y2="17" />
      </svg>
    ),
    titulo: 'Grafo Curricular',
    desc: 'Visualização interativa do currículo como grafo direcionado (DAG), com layout automático por período.',
    color: 'brand-cyan',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M3 6h18M7 12h10M11 18h2" />
      </svg>
    ),
    titulo: 'Ordenação Topológica',
    desc: 'Algoritmos de Kahn (BFS) e DFS para ordenar disciplinas respeitando pré-requisitos.',
    color: 'brand-teal',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M23 4v6h-6" /><path d="M1 20v-6h6" />
        <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
      </svg>
    ),
    titulo: 'Detecção de Ciclos',
    desc: 'Identificação de dependências circulares usando DFS com coloração tripartite (branco/cinza/preto).',
    color: 'red-400',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" />
      </svg>
    ),
    titulo: 'Simulação Acadêmica',
    desc: 'Marque disciplinas concluídas e veja em tempo real quais ficam disponíveis, com recomendações da API.',
    color: 'orange-400',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    titulo: 'Análise de Gargalos',
    desc: 'Identifica disciplinas com alto grau de dependência que são pontos críticos no fluxo curricular.',
    color: 'orange-400',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <circle cx="12" cy="4" r="2" /><circle cx="5" cy="20" r="2" /><circle cx="19" cy="20" r="2" />
        <line x1="12" y1="6" x2="12" y2="12" /><line x1="12" y1="12" x2="5" y2="18" /><line x1="12" y1="12" x2="19" y2="18" />
      </svg>
    ),
    titulo: 'Hierarquia DFS',
    desc: 'Visualização da árvore de profundidade com classificação de arestas: árvore, retorno, cruzamento.',
    color: 'purple-400',
  },
]

const ENDPOINTS = [
  { method: 'GET',  path: '/api/disciplinas',                          desc: 'Lista todas as disciplinas' },
  { method: 'GET',  path: '/api/disciplinas/{codigo}',                 desc: 'Busca disciplina por código' },
  { method: 'GET',  path: '/api/disciplinas/periodo/{n}',              desc: 'Filtra por período' },
  { method: 'GET',  path: '/api/disciplinas/tipo/{tipo}',              desc: 'Filtra por tipo (NUCLEO, OPTATIVA…)' },
  { method: 'GET',  path: '/api/disciplinas/ordem-topologica',         desc: 'Retorna ordenação topológica (Kahn)' },
  { method: 'GET',  path: '/api/disciplinas/fluxo-por-periodo',        desc: 'Mapa período → disciplinas' },
  { method: 'GET',  path: '/api/disciplinas/estatisticas',             desc: 'Estatísticas do currículo' },
  { method: 'POST', path: '/api/recomendacao/proximas',                desc: 'Recomenda próximas disciplinas' },
  { method: 'POST', path: '/api/recomendacao/verificar/{codigo}',      desc: 'Verifica se pode matricular' },
  { method: 'POST', path: '/api/recomendacao/progresso',               desc: 'Calcula progresso do aluno' },
]

const METHOD_COLORS = {
  GET:  'bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20',
  POST: 'bg-orange-500/10 text-orange-400 border border-orange-500/20',
}

export default function SobrePage() {
  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">

      {/* Hero */}
      <motion.div
        className="card p-10 text-center relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan/5 via-transparent to-brand-teal/5 pointer-events-none" />
        <div className="relative">
          <div className="w-20 h-20 rounded-2xl bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center mx-auto">
            <svg className="w-10 h-10 text-brand-cyan" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <circle cx="5" cy="12" r="2.5" />
              <circle cx="19" cy="6" r="2.5" />
              <circle cx="19" cy="18" r="2.5" />
              <line x1="7.5" y1="11" x2="16.5" y2="7" />
              <line x1="7.5" y1="13" x2="16.5" y2="17" />
            </svg>
          </div>
          <h1 className="font-display text-4xl font-bold text-white mt-6">CurriGraph</h1>
          <p className="text-brand-cyan/60 font-mono text-sm mt-1">v1.0 · Sistema Acadêmico Baseado em Grafos</p>
          <p className="text-white/40 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            Sistema para análise e visualização de currículos acadêmicos usando
            algoritmos de teoria dos grafos — ordenação topológica, DFS, detecção de ciclos e análise de gargalos.
          </p>
          <div className="flex items-center justify-center gap-6 mt-6 text-sm text-white/30">
            <span>Disciplinas de CC2221</span>
            <span>·</span>
            <span>UNIT · Engenharia de Software</span>
            <span>·</span>
            <span>2024</span>
          </div>
        </div>
      </motion.div>

      {/* Funcionalidades */}
      <div>
        <h2 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-4">Funcionalidades</h2>
        <div className="grid grid-cols-3 gap-4">
          {FUNCIONALIDADES.map((f, i) => (
            <motion.div
              key={f.titulo}
              className="card p-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <div className={`w-9 h-9 rounded-lg bg-surface-600 border border-white/5 flex items-center justify-center mb-3 text-${f.color}`}>
                {f.icon}
              </div>
              <div className="text-sm font-semibold text-white mb-1">{f.titulo}</div>
              <div className="text-xs text-white/40 leading-relaxed">{f.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tecnologias */}
      <div className="grid grid-cols-2 gap-5">
        {TECNOLOGIAS.map(grupo => (
          <div key={grupo.grupo} className="card p-5">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full bg-${grupo.color}`} />
              {grupo.grupo}
            </h3>
            <div className="space-y-2">
              {grupo.items.map(item => (
                <div key={item.nome} className="flex items-start gap-3">
                  <div className={`mt-1 w-1.5 h-1.5 rounded-full bg-${grupo.color}/50 flex-shrink-0`} />
                  <div>
                    <div className="text-xs font-medium text-white/70">{item.nome}</div>
                    <div className="text-[11px] text-white/30">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* API Endpoints */}
      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-white/5">
          <h3 className="text-sm font-semibold text-white">API REST — Spring Boot :8080</h3>
          <p className="text-xs text-white/30 mt-0.5">Endpoints disponíveis no backend</p>
        </div>
        <div className="divide-y divide-white/5">
          {ENDPOINTS.map(ep => (
            <div key={ep.path} className="flex items-center gap-4 px-5 py-3">
              <span className={`text-[10px] font-bold px-2 py-1 rounded-md flex-shrink-0 ${METHOD_COLORS[ep.method]}`}>
                {ep.method}
              </span>
              <code className="font-mono text-xs text-white/60 flex-shrink-0">{ep.path}</code>
              <span className="text-xs text-white/30 truncate">{ep.desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Algoritmos */}
      <div className="card p-6">
        <h3 className="text-sm font-semibold text-white mb-4">Algoritmos Implementados</h3>
        <div className="grid grid-cols-3 gap-4">
          {[
            {
              nome: 'Kahn (BFS)',
              complexidade: 'O(V + E)',
              desc: 'Ordenação topológica por grau de entrada. Enfileira vértices com grau 0 e remove arestas iterativamente.',
              color: 'brand-cyan',
            },
            {
              nome: 'DFS Topológica',
              complexidade: 'O(V + E)',
              desc: 'Percurso em profundidade com backtracking. Classifica arestas em árvore, retorno, direto e cruzamento.',
              color: 'brand-teal',
            },
            {
              nome: 'Detecção de Ciclos',
              complexidade: 'O(V + E)',
              desc: 'DFS com coloração tripartite. Aresta para nó CINZA indica ciclo. Extrai o caminho circular completo.',
              color: 'red-400',
            },
          ].map(a => (
            <div key={a.nome} className="bg-surface-600 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className={`text-sm font-semibold text-${a.color}`}>{a.nome}</span>
                <code className={`text-[10px] font-mono text-${a.color}/60`}>{a.complexidade}</code>
              </div>
              <p className="text-xs text-white/40 leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
