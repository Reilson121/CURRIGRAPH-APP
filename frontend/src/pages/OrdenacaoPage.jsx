import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useGraph } from '../contexts/GraphContext'
import { kahnSteps, dfsSteps } from '../utils/graphUtils'

export default function OrdenacaoPage() {
  const { disciplinas, prerequisitos } = useGraph()

  const { ordemFinal: kahnOrder } = useMemo(() => kahnSteps(disciplinas, prerequisitos), [disciplinas, prerequisitos])
  const { ordemFinal: dfsOrder } = useMemo(() => dfsSteps(disciplinas, prerequisitos), [disciplinas, prerequisitos])

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="card p-5 flex items-center gap-6">
        <div>
          <h2 className="font-display font-bold text-lg text-white mb-1">Ordenação Topológica</h2>
          <p className="text-sm text-white/40">Duas abordagens: Algoritmo de Kahn (BFS) e DFS</p>
        </div>
        <div className="ml-auto flex items-center gap-4 text-sm">
          <div className="badge-cyan">{disciplinas.length} disciplinas</div>
          <div className="badge-teal">{prerequisitos.length} arestas</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Kahn */}
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center">
              <span className="text-brand-cyan font-bold text-xs">BFS</span>
            </div>
            <div>
              <div className="font-semibold text-white text-sm">Algoritmo de Kahn</div>
              <div className="text-xs text-white/40">Baseado em graus de entrada</div>
            </div>
          </div>
          <div className="divide-y divide-white/5 max-h-[calc(100vh-340px)] overflow-y-auto">
            {kahnOrder.map((codigo, i) => {
              const d = disciplinas.find(x => x.codigo === codigo)
              return d ? (
                <motion.div
                  key={codigo}
                  className="flex items-center gap-4 px-5 py-3"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.02 }}
                >
                  <span className="w-7 h-7 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-xs font-bold text-brand-cyan flex-shrink-0">
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white truncate">{d.nome}</div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="font-mono text-[10px] text-brand-cyan/60">{d.codigo}</span>
                      <span className="text-[10px] text-white/30">P{d.periodo} · {d.cargaHoraria}h</span>
                    </div>
                  </div>
                </motion.div>
              ) : null
            })}
          </div>
        </div>

        {/* DFS */}
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
              <span className="text-purple-400 font-bold text-xs">DFS</span>
            </div>
            <div>
              <div className="font-semibold text-white text-sm">DFS Topológico</div>
              <div className="text-xs text-white/40">Busca em profundidade + pilha</div>
            </div>
          </div>
          <div className="divide-y divide-white/5 max-h-[calc(100vh-340px)] overflow-y-auto">
            {dfsOrder.map((codigo, i) => {
              const d = disciplinas.find(x => x.codigo === codigo)
              return d ? (
                <motion.div
                  key={codigo}
                  className="flex items-center gap-4 px-5 py-3"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.02 }}
                >
                  <span className="w-7 h-7 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-xs font-bold text-purple-400 flex-shrink-0">
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white truncate">{d.nome}</div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="font-mono text-[10px] text-purple-400/60">{d.codigo}</span>
                      <span className="text-[10px] text-white/30">P{d.periodo} · {d.cargaHoraria}h</span>
                    </div>
                  </div>
                </motion.div>
              ) : null
            })}
          </div>
        </div>
      </div>
    </div>
  )
}