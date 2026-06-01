import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGraph } from '../contexts/GraphContext'
import { detectarCiclos, buildAdjacencyList } from '../utils/graphUtils'

function CycleVisual({ ciclo, disciplinas }) {
  const nameMap = Object.fromEntries(disciplinas.map(d => [d.codigo, d.nome]))
  const nodes   = ciclo.length
  const radius  = 90
  const cx = 140, cy = 140

  const pts = ciclo.map((_, i) => {
    const angle = (2 * Math.PI * i) / nodes - Math.PI / 2
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    }
  })

  return (
    <svg viewBox="0 0 280 280" className="w-full max-w-[220px] mx-auto">
      {/* edges */}
      {pts.map((p, i) => {
        const next = pts[(i + 1) % nodes]
        const mx   = (p.x + next.x) / 2
        const my   = (p.y + next.y) / 2
        const dx   = next.x - p.x
        const dy   = next.y - p.y
        const len  = Math.sqrt(dx * dx + dy * dy)
        const nx   = -dy / len, ny = dx / len
        const bx   = mx + nx * 20, by = my + ny * 20
        return (
          <g key={i}>
            <path
              d={`M${p.x},${p.y} Q${bx},${by} ${next.x},${next.y}`}
              fill="none"
              stroke="#EF4444"
              strokeWidth="1.5"
              strokeOpacity="0.6"
              markerEnd="url(#arrow)"
            />
          </g>
        )
      })}
      <defs>
        <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#EF4444" fillOpacity="0.7" />
        </marker>
      </defs>
      {/* nodes */}
      {pts.map((p, i) => (
        <g key={ciclo[i]}>
          <circle cx={p.x} cy={p.y} r="22" fill="#1E2640" stroke="#EF4444" strokeWidth="1.5" strokeOpacity="0.5" />
          <text x={p.x} y={p.y - 4} textAnchor="middle" fontSize="7" fill="#EF4444" fontFamily="monospace">{ciclo[i]}</text>
          <text x={p.x} y={p.y + 8} textAnchor="middle" fontSize="5.5" fill="rgba(255,255,255,0.4)"
            style={{ overflow: 'hidden' }}>
            {(nameMap[ciclo[i]] || '').split(' ').slice(0, 2).join(' ')}
          </text>
        </g>
      ))}
    </svg>
  )
}

function AdjacencyInspector({ disciplinas, prerequisitos }) {
  const [search, setSearch] = useState('')
  const nameMap = Object.fromEntries(disciplinas.map(d => [d.codigo, d.nome]))
  const adj = buildAdjacencyList(disciplinas, prerequisitos)

  const filtered = useMemo(() => {
    if (!search) return []
    const q = search.toLowerCase()
    return disciplinas.filter(d =>
      d.codigo.toLowerCase().includes(q) || d.nome.toLowerCase().includes(q)
    ).slice(0, 8)
  }, [disciplinas, search])

  const selected = filtered[0]
  const successors = selected ? (adj[selected.codigo] || []) : []
  const predecessors = selected ? prerequisitos.filter(e => e.destino === selected.codigo).map(e => e.origem) : []

  return (
    <div className="card p-5">
      <h3 className="text-sm font-semibold text-white mb-3">Inspetor de Adjacência</h3>
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Buscar disciplina..."
        className="w-full bg-surface-600 border border-white/5 rounded-lg px-3 py-1.5 text-sm text-white placeholder-white/20 outline-none focus:border-brand-cyan/30 mb-3"
      />
      {selected ? (
        <div className="space-y-3">
          <div className="bg-surface-600 rounded-lg p-3">
            <div className="font-mono text-xs text-brand-cyan">{selected.codigo}</div>
            <div className="text-sm font-medium text-white">{selected.nome}</div>
            <div className="text-xs text-white/30 mt-0.5">Período {selected.periodo}</div>
          </div>
          <div>
            <div className="text-xs text-white/40 mb-1.5">Arestas de saída ({successors.length})</div>
            {successors.length === 0 ? (
              <div className="text-xs text-white/20 italic">Nenhuma</div>
            ) : (
              <div className="space-y-1">
                {successors.map(s => (
                  <div key={s} className="flex items-center gap-2 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-teal flex-shrink-0" />
                    <span className="font-mono text-brand-teal">{s}</span>
                    <span className="text-white/40 truncate">{nameMap[s]}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            <div className="text-xs text-white/40 mb-1.5">Arestas de entrada ({predecessors.length})</div>
            {predecessors.length === 0 ? (
              <div className="text-xs text-white/20 italic">Nenhuma</div>
            ) : (
              <div className="space-y-1">
                {predecessors.map(s => (
                  <div key={s} className="flex items-center gap-2 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0" />
                    <span className="font-mono text-orange-400">{s}</span>
                    <span className="text-white/40 truncate">{nameMap[s]}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="text-xs text-white/20 text-center py-4">
          {search ? 'Nenhuma disciplina encontrada' : 'Digite para inspecionar'}
        </div>
      )}
    </div>
  )
}

export default function CiclosPage() {
  const { disciplinas, prerequisitos, loading } = useGraph()
  const [selectedCiclo, setSelectedCiclo] = useState(0)

  const ciclos  = useMemo(() => detectarCiclos(disciplinas, prerequisitos), [disciplinas, prerequisitos])
  const temCiclo = ciclos.length > 0

  const nameMap = Object.fromEntries(disciplinas.map(d => [d.codigo, d.nome]))

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center h-64">
        <div className="flex items-center gap-3 text-white/40">
          <div className="w-5 h-5 border-2 border-brand-cyan/40 border-t-brand-cyan rounded-full animate-spin" />
          <span>Carregando grafo…</span>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div className="card p-5 flex items-center gap-5">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${temCiclo ? 'bg-red-500/10 border border-red-500/20' : 'bg-brand-teal/10 border border-brand-teal/20'}`}>
          {temCiclo ? (
            <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M12 9v4" /><circle cx="12" cy="17" r="1" fill="currentColor" />
              <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
            </svg>
          ) : (
            <svg className="w-6 h-6 text-brand-teal" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
        <div>
          <h1 className={`font-display font-bold text-xl ${temCiclo ? 'text-red-400' : 'text-brand-teal'}`}>
            {temCiclo ? `${ciclos.length} Ciclo${ciclos.length > 1 ? 's' : ''} Detectado${ciclos.length > 1 ? 's' : ''}` : 'Grafo Acíclico Válido'}
          </h1>
          <p className="text-sm text-white/40 mt-0.5">
            {temCiclo
              ? 'Dependências circulares encontradas — o grafo não é um DAG'
              : 'Nenhuma dependência circular. Ordenação topológica é possível.'}
          </p>
        </div>
        <div className="ml-auto flex items-center gap-3 text-sm">
          <div className="card px-3 py-1.5 text-white/50">{disciplinas.length} vértices</div>
          <div className="card px-3 py-1.5 text-white/50">{prerequisitos.length} arestas</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {/* Main area */}
        <div className="col-span-2 space-y-4">
          {!temCiclo ? (
            /* DAG válido — mostra stats */
            <div className="card p-10 text-center">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', bounce: 0.4 }}
                className="w-24 h-24 rounded-full bg-brand-teal/10 border border-brand-teal/20 flex items-center justify-center mx-auto"
              >
                <svg className="w-12 h-12 text-brand-teal" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </motion.div>
              <h2 className="text-2xl font-display font-bold text-brand-teal mt-6">Nenhum Ciclo Detectado</h2>
              <p className="text-white/40 mt-2 max-w-md mx-auto text-sm">
                O currículo forma um DAG (Grafo Acíclico Dirigido) válido.
                Todos os pré-requisitos são consistentes e uma ordenação topológica é sempre possível.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-4 max-w-sm mx-auto">
                {[
                  { label: 'Vértices', value: disciplinas.length },
                  { label: 'Arestas', value: prerequisitos.length },
                  { label: 'Ciclos', value: 0 },
                ].map(s => (
                  <div key={s.label} className="bg-surface-600 rounded-xl p-3">
                    <div className="text-2xl font-display font-bold text-brand-teal">{s.value}</div>
                    <div className="text-xs text-white/30 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Lista de ciclos */
            <div className="card overflow-hidden">
              <div className="px-5 py-4 border-b border-white/5 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                <span className="text-sm font-semibold text-white">Ciclos Encontrados</span>
                <span className="ml-auto text-xs text-white/30">{ciclos.length} ciclo{ciclos.length > 1 ? 's' : ''}</span>
              </div>
              <div className="divide-y divide-white/5">
                {ciclos.map((ciclo, i) => (
                  <motion.button
                    key={i}
                    onClick={() => setSelectedCiclo(i)}
                    className={`w-full text-left px-5 py-4 transition-colors ${selectedCiclo === i ? 'bg-red-500/5' : 'hover:bg-surface-600/50'}`}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-bold text-red-400">Ciclo #{i + 1}</span>
                      <span className="text-xs text-white/30">{ciclo.length} nó{ciclo.length > 1 ? 's' : ''}</span>
                      {selectedCiclo === i && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-red-400" />}
                    </div>
                    <div className="flex items-center gap-1 flex-wrap">
                      {ciclo.map((c, j) => (
                        <span key={c}>
                          <span className="font-mono text-xs bg-red-500/10 border border-red-500/20 text-red-300 px-2 py-0.5 rounded-md">{c}</span>
                          {j < ciclo.length - 1 && <span className="text-red-500/40 text-xs mx-0.5">→</span>}
                        </span>
                      ))}
                      <span className="text-red-500/40 text-xs mx-0.5">→</span>
                      <span className="font-mono text-xs bg-red-500/10 border border-red-500/20 text-red-300 px-2 py-0.5 rounded-md">{ciclo[0]}</span>
                    </div>
                    <div className="mt-2 text-xs text-white/30">
                      {ciclo.map(c => nameMap[c]).filter(Boolean).join(' · ')}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {/* Visualization */}
          {temCiclo && ciclos[selectedCiclo] && (
            <div className="card p-6">
              <div className="text-sm font-semibold text-white mb-4">Visualização — Ciclo #{selectedCiclo + 1}</div>
              <CycleVisual ciclo={ciclos[selectedCiclo]} disciplinas={disciplinas} />
            </div>
          )}

          {/* DFS explanation */}
          <div className="card p-5">
            <div className="text-sm font-semibold text-white mb-3">Como Funciona a Detecção</div>
            <div className="space-y-2 text-xs text-white/50">
              <p>A detecção usa <span className="text-brand-cyan font-mono">DFS com coloração tripartite</span>: cada nó começa BRANCO (não visitado), fica CINZA durante a exploração e passa a PRETO quando concluído.</p>
              <p>Se durante a DFS encontrarmos uma aresta para um nó CINZA, detectamos um ciclo — esse nó está no caminho atual da recursão.</p>
              <div className="flex items-center gap-4 pt-1">
                {[['BRANCO', 'bg-white/20', 'Não visitado'], ['CINZA', 'bg-white/50', 'Em progresso'], ['PRETO', 'bg-white/80', 'Concluído']].map(([l, c, d]) => (
                  <div key={l} className="flex items-center gap-1.5">
                    <span className={`w-3 h-3 rounded-full ${c}`} />
                    <span><span className="text-white/70 font-mono">{l}</span> — {d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-4">
          <AdjacencyInspector disciplinas={disciplinas} prerequisitos={prerequisitos} />

          <div className="card p-5">
            <div className="text-sm font-semibold text-white mb-3">Métricas do Grafo</div>
            <div className="space-y-2.5">
              {[
                { label: 'Total de vértices',  value: disciplinas.length,     color: 'text-brand-cyan'  },
                { label: 'Total de arestas',   value: prerequisitos.length,   color: 'text-brand-teal'  },
                { label: 'Ciclos detectados',  value: ciclos.length,          color: ciclos.length > 0 ? 'text-red-400' : 'text-brand-teal' },
                { label: 'É DAG válido',       value: temCiclo ? 'Não' : 'Sim', color: temCiclo ? 'text-red-400' : 'text-brand-teal' },
              ].map(m => (
                <div key={m.label} className="flex items-center justify-between">
                  <span className="text-xs text-white/40">{m.label}</span>
                  <span className={`text-sm font-semibold font-mono ${m.color}`}>{m.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
