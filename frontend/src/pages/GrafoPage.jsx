import { useState } from 'react'
import { motion } from 'framer-motion'
import GraphCanvas from '../components/graph/GraphCanvas'
import { useGraph } from '../contexts/GraphContext'
import { useAuth } from '../contexts/AuthContext'
import { getDisciplinaStatus } from '../utils/graphUtils'

export default function GrafoPage() {
  const { disciplinas, prerequisitos, concluidas } = useGraph()
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all'
    ? disciplinas
    : disciplinas.filter(d => getDisciplinaStatus(d.codigo, concluidas, prerequisitos) === filter)

  const filteredPrereqs = prerequisitos.filter(p =>
    filtered.some(d => d.codigo === p.origem) &&
    filtered.some(d => d.codigo === p.destino)
  )

  return (
    <div className="h-full flex flex-col">
      {/* Page header */}
      <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between flex-shrink-0">
        <div>
          <h2 className="font-display font-bold text-lg text-white">Grafo Curricular Direcionado</h2>
          <p className="text-sm text-white/40">DAG com pré-requisitos como arestas direcionadas</p>
        </div>
        <div className="flex items-center gap-4">
          {/* Legend */}
          {[
            { label: 'Concluída', color: 'bg-brand-cyan' },
            { label: 'Disponível', color: 'bg-brand-teal' },
            { label: 'Bloqueada', color: 'bg-surface-500' },
          ].map(({ label, color }) => (
            <div key={label} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full border-2 border-current ${color}`} />
              <span className="text-xs text-white/50">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Filter bar */}
      <div className="px-6 py-3 border-b border-white/5 flex items-center gap-3 flex-shrink-0">
        {[
          { val: 'all', label: 'Todas' },
          { val: 'concluida', label: 'Concluídas' },
          { val: 'disponivel', label: 'Disponíveis' },
          { val: 'bloqueada', label: 'Bloqueadas' },
        ].map(({ val, label }) => (
          <button
            key={val}
            onClick={() => setFilter(val)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filter === val
                ? 'bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/30'
                : 'text-white/40 hover:text-white/70 hover:bg-white/5'
            }`}
          >
            {label}
          </button>
        ))}
        <span className="ml-auto text-xs text-white/30">{filtered.length} disciplinas · {filteredPrereqs.length} conexões</span>
      </div>

      {/* Graph + detail panel */}
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 relative bg-surface-900/50">
          <GraphCanvas
            disciplinas={filtered}
            prerequisitos={filteredPrereqs}
            concluidas={concluidas}
            showStatus
            onNodeClick={n => setSelected(n.data)}
            className="w-full h-full"
          />
        </div>

        {/* Detail panel */}
        {selected && (
          <motion.div
            className="w-72 border-l border-white/5 bg-surface-800 p-5 overflow-y-auto"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="font-display font-bold text-white">Detalhes</div>
              <button onClick={() => setSelected(null)} className="text-white/30 hover:text-white">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="font-mono text-xs text-brand-cyan mb-2">{selected.codigo}</div>
            <div className="font-semibold text-white text-sm mb-4 leading-snug">{selected.nome}</div>

            <div className="space-y-3">
              {[
                { label: 'Período', val: `${selected.periodo}º Período` },
                { label: 'Carga Horária', val: `${selected.cargaHoraria}h` },
                { label: 'Tipo', val: TIPO_LABELS[selected.tipo] || selected.tipo },
                { label: 'Status', val: selected.status === 'concluida' ? 'Concluída' : selected.status === 'disponivel' ? 'Disponível' : 'Bloqueada' },
              ].map(({ label, val }) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="text-white/40">{label}</span>
                  <span className="text-white font-medium">{val}</span>
                </div>
              ))}
            </div>

            {/* Prerequisites */}
            <div className="mt-5">
              <div className="label mb-2">Pré-requisitos</div>
              {prerequisitos.filter(p => p.destino === selected.codigo).length === 0
                ? <p className="text-xs text-white/30">Nenhum pré-requisito</p>
                : prerequisitos
                    .filter(p => p.destino === selected.codigo)
                    .map(p => {
                      const d = disciplinas.find(x => x.codigo === p.origem)
                      return d ? (
                        <div key={p.origem} className="text-xs text-white/60 py-1 border-b border-white/5">
                          <span className="font-mono text-brand-cyan">{d.codigo}</span> · {d.nome.split(' ').slice(0, 4).join(' ')}
                        </div>
                      ) : null
                    })
              }
            </div>

            {/* Unlocks */}
            <div className="mt-4">
              <div className="label mb-2">Desbloqueia</div>
              {prerequisitos.filter(p => p.origem === selected.codigo).length === 0
                ? <p className="text-xs text-white/30">Não há dependentes</p>
                : prerequisitos
                    .filter(p => p.origem === selected.codigo)
                    .map(p => {
                      const d = disciplinas.find(x => x.codigo === p.destino)
                      return d ? (
                        <div key={p.destino} className="text-xs text-white/60 py-1 border-b border-white/5">
                          <span className="font-mono text-brand-cyan">{d.codigo}</span> · {d.nome.split(' ').slice(0, 4).join(' ')}
                        </div>
                      ) : null
                    })
              }
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}