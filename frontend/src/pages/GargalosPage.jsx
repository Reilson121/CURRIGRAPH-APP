import { useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from 'recharts'

import { useGraph } from '../contexts/GraphContext'
import { identificarGargalos } from '../utils/graphUtils'

const NIVEL_CONFIG = {
  critico: {
    label: 'Crítico',
    color: '#EF4444',
    bg: 'bg-red-500/10 border-red-500/20',
    text: 'text-red-400',
    badge:
      'bg-red-500/15 text-red-400 border border-red-500/20',
    deps: '5+ deps',
  },

  alto: {
    label: 'Alto',
    color: '#F97316',
    bg: 'bg-orange-500/10 border-orange-500/20',
    text: 'text-orange-400',
    badge:
      'bg-orange-500/15 text-orange-400 border border-orange-500/20',
    deps: '2-4 deps',
  },

  medio: {
    label: 'Médio',
    color: '#00BFA5',
    bg: 'bg-teal-500/10 border-teal-500/20',
    text: 'text-teal-400',
    badge:
      'bg-teal-500/15 text-teal-400 border border-teal-500/20',
    deps: '1-2 deps',
  },

  baixo: {
    label: 'Baixo',
    color: '#6366F1',
    bg: 'bg-indigo-500/10 border-indigo-500/20',
    text: 'text-indigo-400',
    badge:
      'bg-indigo-500/15 text-indigo-400 border border-indigo-500/20',
    deps: '0-1 deps',
  },
}

export default function GargalosPage() {
  const { disciplinas, prerequisitos } = useGraph()

  const gargalos = useMemo(() => {
    return identificarGargalos(
      disciplinas,
      prerequisitos
    )
  }, [disciplinas, prerequisitos])

  const chartData = gargalos.slice(0, 10).map(g => ({
    name: g.codigo.slice(-4),
    impacto: g.impactoTotal,
    diretas: g.dependenciasDiretas,
    color:
      NIVEL_CONFIG[g.nivel]?.color || '#6366F1',
  }))

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-6 space-y-5 min-h-full animate-fade-in">

        {/* TOP GRID */}
        <div className="grid grid-cols-5 gap-4">

          {/* CHART */}
          <div className="col-span-3 card p-5">
            <div className="label mb-4">
              Impacto por Disciplina (# de Dependentes)
            </div>

            <ResponsiveContainer
              width="100%"
              height={260}
            >
              <BarChart
                data={chartData}
                layout="vertical"
                barSize={14}
                margin={{ left: 20 }}
              >
                <XAxis
                  type="number"
                  tick={{
                    fill: 'rgba(255,255,255,0.3)',
                    fontSize: 10,
                  }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{
                    fill: 'rgba(255,255,255,0.5)',
                    fontSize: 11,
                    fontFamily: 'JetBrains Mono',
                  }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  contentStyle={{
                    background: '#1A2035',
                    border:
                      '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 8,
                  }}
                  formatter={(v, n) => [
                    v,
                    n === 'impacto'
                      ? 'Impacto total'
                      : 'Diretas',
                  ]}
                />

                <Bar
                  dataKey="impacto"
                  radius={[0, 4, 4, 0]}
                >
                  {chartData.map((entry, i) => (
                    <Cell
                      key={i}
                      fill={entry.color}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* LEGENDA */}
          <div className="col-span-2 card p-5">
            <div className="label mb-4">
              Legenda de Criticidade
            </div>

            <div className="space-y-3">
              {Object.entries(NIVEL_CONFIG).map(
                ([key, cfg]) => (
                  <div
                    key={key}
                    className={`p-3 rounded-xl border ${cfg.bg} flex items-center justify-between`}
                  >
                    <div className="flex items-center gap-3">
                      <svg
                        className={`w-4 h-4 ${cfg.text}`}
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                      </svg>

                      <span
                        className={`font-semibold text-sm ${cfg.text}`}
                      >
                        {cfg.label}
                      </span>
                    </div>

                    <span
                      className={`text-xs font-mono ${cfg.text} opacity-60`}
                    >
                      {cfg.deps}
                    </span>
                  </div>
                )
              )}
            </div>

            <div className="mt-4 p-3 rounded-xl bg-white/3 border border-white/5">
              <p className="text-xs text-white/40 leading-relaxed">
                <strong className="text-white/60">
                  Definição:
                </strong>{' '}
                Um gargalo é qualquer disciplina cuja
                reprovação bloqueia direta ou
                indiretamente outras disciplinas do
                currículo.
              </p>
            </div>
          </div>
        </div>

        {/* RANKING */}
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
            <div className="font-semibold text-white">
              Ranking de Gargalos Curriculares
            </div>

            <span className="text-xs text-white/30">
              {gargalos.length} disciplinas analisadas
            </span>
          </div>

          <div className="divide-y divide-white/5">
            {gargalos.map((g, i) => {
              const cfg = NIVEL_CONFIG[g.nivel]

              const maxImpact =
                gargalos[0]?.impactoTotal || 1

              return (
                <motion.div
                  key={g.codigo}
                  className="flex items-center gap-4 px-5 py-4"
                  initial={{
                    opacity: 0,
                    x: -10,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    delay: i * 0.04,
                  }}
                >
                  {/* RANK */}
                  <span className="w-8 h-8 rounded-full bg-surface-600 border border-white/10 flex items-center justify-center text-xs font-bold text-white/60 flex-shrink-0">
                    #{i + 1}
                  </span>

                  {/* ICON */}
                  <svg
                    className={`w-5 h-5 ${cfg.text} flex-shrink-0`}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>

                  {/* INFO */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs text-brand-cyan">
                        {g.codigo}
                      </span>

                      <span className="font-semibold text-sm text-white truncate">
                        {g.nome
                          .split(' ')
                          .slice(0, 5)
                          .join(' ')}
                      </span>
                    </div>

                    <div className="text-xs text-white/40">
                      Período {g.periodo} ·{' '}
                      {g.dependenciasDiretas} dep.
                      diretas · {g.impactoTotal}{' '}
                      impacto total
                    </div>
                  </div>

                  {/* BAR */}
                  <div className="w-40 flex items-center gap-3">
                    <div className="flex-1 h-1.5 bg-surface-600 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          backgroundColor:
                            cfg.color,
                        }}
                        initial={{ width: 0 }}
                        animate={{
                          width: `${(
                            (g.impactoTotal /
                              maxImpact) *
                            100
                          ).toFixed(0)}%`,
                        }}
                        transition={{
                          delay:
                            0.3 + i * 0.04,
                          duration: 0.6,
                        }}
                      />
                    </div>

                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${cfg.badge}`}
                    >
                      {cfg.label}
                    </span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

      </div>
    </div>
  )
}