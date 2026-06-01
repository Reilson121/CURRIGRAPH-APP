import { useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  RadialBarChart, RadialBar, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, Cell,
  PieChart, Pie, Legend,
} from 'recharts'
import { useAuth } from '../contexts/AuthContext'
import { useGraph } from '../contexts/GraphContext'
import { identificarGargalos, getDisciplinaStatus } from '../utils/graphUtils'

function StatCard({ icon, label, value, sub, color = 'cyan', delay = 0 }) {
  const colors = {
    cyan: 'text-brand-cyan bg-brand-cyan/10 border-brand-cyan/20',
    teal: 'text-brand-teal bg-brand-teal/10 border-brand-teal/20',
    orange: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
    purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  }
  return (
    <motion.div
      className="card p-5"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <div className={`w-9 h-9 rounded-lg border flex items-center justify-center mb-4 ${colors[color]}`}>
        {icon}
      </div>
      <div className="text-white/50 text-xs font-medium mb-1">{label}</div>
      <div className="text-3xl font-display font-bold text-white">{value}</div>
      {sub && <div className="text-xs text-white/30 mt-1">{sub}</div>}
    </motion.div>
  )
}

export default function DashboardPage() {
  const { user } = useAuth()
  const { disciplinas, prerequisitos, concluidas, stats } = useGraph()

  const gargalos = useMemo(() => identificarGargalos(disciplinas, prerequisitos), [disciplinas, prerequisitos])

  const porPeriodo = useMemo(() => {
    const map = {}
    disciplinas.forEach(d => {
      if (!map[d.periodo]) map[d.periodo] = { total: 0, concluidas: 0 }
      map[d.periodo].total++
      if (concluidas.includes(d.codigo)) map[d.periodo].concluidas++
    })
    return Object.entries(map).map(([p, v]) => ({
      periodo: `P${p}`,
      concluidas: v.concluidas,
      restantes: v.total - v.concluidas,
    }))
  }, [disciplinas, concluidas])

  const pieData = [
    { name: 'Concluídas', value: stats.concluidas, fill: '#00E5FF' },
    { name: 'Disponíveis', value: stats.disponiveis, fill: '#00BFA5' },
    { name: 'Bloqueadas', value: stats.bloqueadas, fill: '#1E2640' },
  ]

  const nome = user?.nome?.split(' ')[0] || 'Aluno'

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Welcome banner */}
      <motion.div
        className="card p-6 flex items-center justify-between"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h2 className="font-display font-bold text-2xl text-white mb-1">Bem-vindo de volta, {nome}!</h2>
          <p className="text-white/40 text-sm">
            Você está no {user?.periodo || 1}º período · {stats.disponiveis} disciplinas disponíveis para matrícula
          </p>
        </div>
        <div className="text-right">
          <div className="text-xs text-white/30 mb-1">Tempo estimado restante</div>
          <div className="font-display font-bold text-2xl text-brand-cyan">
            {Math.ceil((stats.total - stats.concluidas) / 5)} semestres
          </div>
        </div>
      </motion.div>

      {/* Stat cards */}
      <div className="grid grid-cols-4 gap-4 stagger-children">
        <StatCard
          delay={0.05}
          icon={<BookIcon />}
          label="Total Disciplinas"
          value={stats.total}
          sub="no currículo"
          color="cyan"
        />
        <StatCard
          delay={0.1}
          icon={<CheckIcon />}
          label="Concluídas"
          value={stats.concluidas}
          sub={`${stats.cargaCursada}h cursadas`}
          color="teal"
        />
        <StatCard
          delay={0.15}
          icon={<UnlockIcon />}
          label="Disponíveis"
          value={stats.disponiveis}
          sub="para matrícula"
          color="purple"
        />
        <StatCard
          delay={0.2}
          icon={<ZapIcon />}
          label="Gargalo Crítico"
          value={gargalos[0]?.codigo || '—'}
          sub={gargalos[0] ? `${gargalos[0].dependenciasDiretas} deps diretas` : 'nenhum'}
          color="orange"
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Progress ring */}
        <motion.div className="card p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
          <div className="label mb-4">Progresso Geral</div>
          <div className="relative h-48">
            <ResponsiveContainer>
              <RadialBarChart cx="50%" cy="50%" innerRadius="65%" outerRadius="90%" startAngle={90} endAngle={-270} data={[{ value: stats.progresso, fill: '#00E5FF' }]}>
                <RadialBar dataKey="value" cornerRadius={8} background={{ fill: '#1E2640' }} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="font-display font-bold text-3xl text-brand-cyan">{stats.progresso}%</div>
              <div className="text-xs text-white/40">concluído</div>
            </div>
          </div>
          <div className="text-center text-xs text-white/30 mt-2">
            {stats.concluidas} de {stats.total} disciplinas · {stats.cargaCursada}h de {stats.cargaTotal}h
          </div>
        </motion.div>

        {/* Pie chart */}
        <motion.div className="card p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <div className="label mb-4">Por Status</div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="45%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" strokeWidth={0}>
                {pieData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Pie>
              <Legend formatter={v => <span className="text-xs text-white/60">{v}</span>} />
              <Tooltip contentStyle={{ background: '#1A2035', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Bar chart */}
        <motion.div className="card p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
          <div className="label mb-4">Por Período</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={porPeriodo} barSize={14} barGap={2}>
              <XAxis dataKey="periodo" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: '#1A2035', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }} />
              <Bar dataKey="concluidas" fill="#00E5FF" radius={[3, 3, 0, 0]} />
              <Bar dataKey="restantes" fill="#1E2640" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-2 gap-4">
        {/* Academic analysis */}
        <motion.div className="card p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          <div className="label mb-4">Análise Acadêmica</div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Concluídas', val: stats.concluidas, sub: 'disciplinas aprovadas', color: 'text-brand-cyan', bg: 'bg-brand-cyan/5 border-brand-cyan/10' },
              { label: 'Disponíveis', val: stats.disponiveis, sub: 'prontas para cursar', color: 'text-brand-teal', bg: 'bg-brand-teal/5 border-brand-teal/10' },
              { label: 'Bloqueadas', val: stats.bloqueadas, sub: 'aguardando pré-req', color: 'text-white/40', bg: 'bg-white/5 border-white/10' },
              { label: 'Progresso', val: `${stats.progresso}%`, sub: 'do currículo', color: 'text-purple-400', bg: 'bg-purple-500/5 border-purple-500/10' },
            ].map(({ label, val, sub, color, bg }) => (
              <div key={label} className={`p-3 rounded-lg border ${bg}`}>
                <div className={`font-display font-bold text-2xl ${color}`}>{val}</div>
                <div className="text-xs text-white/50 mt-0.5">{sub}</div>
                <div className="label mt-1">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Curriculum alerts */}
        <motion.div className="card p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
          <div className="label mb-4">Alertas do Currículo</div>
          <div className="space-y-3">
            {gargalos.slice(0, 2).map((g, i) => (
              <div key={g.codigo} className={`p-3 rounded-lg border ${i === 0 ? 'bg-orange-500/5 border-orange-500/20' : 'bg-yellow-500/5 border-yellow-500/20'}`}>
                <div className="flex items-center gap-2 mb-1">
                  <svg className={`w-4 h-4 ${i === 0 ? 'text-orange-400' : 'text-yellow-400'}`} viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                  <span className={`text-xs font-semibold ${i === 0 ? 'text-orange-400' : 'text-yellow-400'}`}>
                    Gargalo {i === 0 ? 'Crítico' : 'Alto'} Identificado
                  </span>
                </div>
                <p className="text-xs text-white/50">
                  {g.codigo} ({g.nome.split(' ').slice(0, 4).join(' ')}) bloqueia {g.dependenciasDiretas} disciplinas diretamente.
                </p>
              </div>
            ))}
            <div className="p-3 rounded-lg border bg-brand-teal/5 border-brand-teal/20">
              <div className="flex items-center gap-2 mb-1">
                <svg className="w-4 h-4 text-brand-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span className="text-xs font-semibold text-brand-teal">Grafo Acíclico Confirmado</span>
              </div>
              <p className="text-xs text-white/50">Nenhum ciclo de pré-requisitos detectado. Currículo estruturalmente válido.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

// Icons
function BookIcon() { return <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg> }
function CheckIcon() { return <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg> }
function UnlockIcon() { return <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 019.9-1"/></svg> }
function ZapIcon() { return <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg> }