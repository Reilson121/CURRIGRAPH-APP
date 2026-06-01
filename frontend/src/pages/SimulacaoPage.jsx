import { useState, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGraph } from '../contexts/GraphContext'
import { useAuth } from '../contexts/AuthContext'
import { recomendarProximas, verificarMatricula, calcularProgresso } from '../services/api'

const TIPO_COLORS = {
  NUCLEO:        { bg: 'bg-brand-cyan/10 border-brand-cyan/20 text-brand-cyan',    dot: 'bg-brand-cyan' },
  HUMANIDADES:   { bg: 'bg-purple-500/10 border-purple-500/20 text-purple-400',    dot: 'bg-purple-400' },
  OPTATIVA:      { bg: 'bg-orange-500/10 border-orange-500/20 text-orange-400',    dot: 'bg-orange-400' },
  EXTENSIONISTA: { bg: 'bg-brand-teal/10 border-brand-teal/20 text-brand-teal',   dot: 'bg-brand-teal' },
}

function DisciplinaCard({ disciplina, status, selected, onToggle, loading }) {
  const tipo = TIPO_COLORS[disciplina.tipo] || TIPO_COLORS.NUCLEO

  const statusConfig = {
    concluida:   { border: 'border-brand-cyan/40', ring: 'ring-2 ring-brand-cyan/30', icon: '✓', iconColor: 'text-brand-cyan' },
    disponivel:  { border: 'border-brand-teal/30',  ring: '',                          icon: '○', iconColor: 'text-brand-teal'  },
    bloqueada:   { border: 'border-white/5',         ring: '',                          icon: '✕', iconColor: 'text-white/20'   },
  }
  const sc = statusConfig[status] || statusConfig.bloqueada

  return (
    <motion.button
      layout
      onClick={() => status !== 'bloqueada' && onToggle(disciplina.codigo)}
      disabled={loading || status === 'bloqueada'}
      className={`
        relative w-full text-left p-3 rounded-xl border transition-all duration-150
        bg-surface-700 ${sc.border} ${sc.ring}
        ${status === 'bloqueada' ? 'opacity-40 cursor-not-allowed' : 'hover:border-brand-cyan/30 cursor-pointer'}
      `}
      whileHover={status !== 'bloqueada' ? { scale: 1.01 } : {}}
      whileTap={status !== 'bloqueada' ? { scale: 0.98 } : {}}
    >
      <div className="flex items-start gap-2.5">
        <span className={`mt-0.5 text-sm font-bold flex-shrink-0 ${sc.iconColor}`}>{sc.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="font-mono text-[10px] text-white/30">{disciplina.codigo}</span>
            <span className={`inline-flex items-center text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${tipo.bg}`}>
              {disciplina.tipo}
            </span>
          </div>
          <div className="text-xs font-medium text-white/80 leading-tight line-clamp-2">
            {disciplina.nome}
          </div>
          <div className="text-[10px] text-white/30 mt-1">{disciplina.cargaHoraria}h · P{disciplina.periodo}</div>
        </div>
      </div>
    </motion.button>
  )
}

export default function SimulacaoPage() {
  const { disciplinas, prerequisitos, loading: graphLoading } = useGraph()
  const { user, updateConcluidas } = useAuth()

  const [concluidas, setConcluidas] = useState(() => new Set(user?.concluidas || []))
  const [recomendadas, setRecomendadas] = useState([])
  const [progresso, setProgresso]     = useState(null)
  const [verificacao, setVerificacao] = useState(null)
  const [loadingApi, setLoadingApi]   = useState(false)
  const [selectedPeriodo, setSelectedPeriodo] = useState(null)
  const [searchTerm, setSearchTerm]   = useState('')

  // Derive status per disciplina
  const statusMap = useMemo(() => {
    const map = {}
    disciplinas.forEach(d => {
      if (concluidas.has(d.codigo)) {
        map[d.codigo] = 'concluida'
        return
      }
      const prereqs = d.codigosPrerequisitos || []
      const allMet  = prereqs.every(p => concluidas.has(p))
      map[d.codigo] = allMet ? 'disponivel' : 'bloqueada'
    })
    return map
  }, [disciplinas, concluidas])

  const periodos = useMemo(() => [...new Set(disciplinas.map(d => d.periodo))].sort((a, b) => a - b), [disciplinas])

  const filtered = useMemo(() => {
    let list = disciplinas
    if (selectedPeriodo !== null) list = list.filter(d => d.periodo === selectedPeriodo)
    if (searchTerm) list = list.filter(d =>
      d.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.codigo.toLowerCase().includes(searchTerm.toLowerCase())
    )
    return list
  }, [disciplinas, selectedPeriodo, searchTerm])

  const stats = useMemo(() => ({
    total:      disciplinas.length,
    concluidas: concluidas.size,
    disponiveis: disciplinas.filter(d => statusMap[d.codigo] === 'disponivel').length,
    bloqueadas:  disciplinas.filter(d => statusMap[d.codigo] === 'bloqueada').length,
    pct: disciplinas.length ? Math.round((concluidas.size / disciplinas.length) * 100) : 0,
    cargaCursada: disciplinas.filter(d => concluidas.has(d.codigo)).reduce((a, d) => a + (d.cargaHoraria || 0), 0),
    cargaTotal: disciplinas.reduce((a, d) => a + (d.cargaHoraria || 0), 0),
  }), [disciplinas, concluidas, statusMap])

  const toggleDisciplina = useCallback(async (codigo) => {
    const next = new Set(concluidas)
    if (next.has(codigo)) next.delete(codigo)
    else next.add(codigo)
    setConcluidas(next)
    updateConcluidas([...next])

    // Sync com backend
    setLoadingApi(true)
    try {
      const codigos = [...next]
      const [prox, prog] = await Promise.all([
        recomendarProximas(codigos),
        calcularProgresso(codigos),
      ])
      setRecomendadas(prox)
      setProgresso(prog)
      setVerificacao(null)
    } catch {
      // silently ignore if backend is down
    } finally {
      setLoadingApi(false)
    }
  }, [concluidas, updateConcluidas])

  const handleVerificarMatricula = useCallback(async (codigo) => {
    setLoadingApi(true)
    try {
      const result = await verificarMatricula(codigo, [...concluidas])
      setVerificacao({ codigo, ...result })
    } catch {
      setVerificacao({ codigo, erro: 'Backend indisponível' })
    } finally {
      setLoadingApi(false)
    }
  }, [concluidas])

  if (graphLoading) {
    return (
      <div className="p-6 flex items-center justify-center h-64">
        <div className="flex items-center gap-3 text-white/40">
          <div className="w-5 h-5 border-2 border-brand-cyan/40 border-t-brand-cyan rounded-full animate-spin" />
          <span>Carregando currículo...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left: grade curricular */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <div className="flex-shrink-0 px-6 pt-6 pb-4 border-b border-white/5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="font-display font-bold text-xl text-white">Simulação Acadêmica</h1>
              <p className="text-sm text-white/40 mt-0.5">Marque as disciplinas concluídas e veja o que está disponível</p>
            </div>
            {loadingApi && (
              <div className="flex items-center gap-2 text-xs text-brand-cyan/60">
                <div className="w-3 h-3 border border-brand-cyan/40 border-t-brand-cyan rounded-full animate-spin" />
                Sincronizando…
              </div>
            )}
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-4 gap-3 mb-4">
            {[
              { label: 'Concluídas',  value: stats.concluidas,  color: 'text-brand-cyan' },
              { label: 'Disponíveis', value: stats.disponiveis, color: 'text-brand-teal' },
              { label: 'Bloqueadas',  value: stats.bloqueadas,  color: 'text-white/30'   },
              { label: 'Progresso',   value: `${stats.pct}%`,   color: 'text-orange-400' },
            ].map(s => (
              <div key={s.label} className="card px-3 py-2.5">
                <div className="text-[10px] text-white/40 mb-0.5">{s.label}</div>
                <div className={`text-xl font-display font-bold ${s.color}`}>{s.value}</div>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div className="h-1.5 bg-surface-600 rounded-full overflow-hidden mb-4">
            <motion.div
              className="h-full bg-gradient-to-r from-brand-cyan to-brand-teal rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${stats.pct}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2">
            <input
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Buscar disciplina..."
              className="flex-1 bg-surface-600 border border-white/5 rounded-lg px-3 py-1.5 text-sm text-white placeholder-white/20 outline-none focus:border-brand-cyan/30"
            />
            <button
              onClick={() => setSelectedPeriodo(null)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${selectedPeriodo === null ? 'bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/20' : 'text-white/40 hover:text-white/60 border border-white/5'}`}
            >
              Todos
            </button>
            {periodos.map(p => (
              <button
                key={p}
                onClick={() => setSelectedPeriodo(selectedPeriodo === p ? null : p)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${selectedPeriodo === p ? 'bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/20' : 'text-white/40 hover:text-white/60 border border-white/5'}`}
              >
                P{p}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-2 xl:grid-cols-3 gap-2">
            <AnimatePresence>
              {filtered.map((d, i) => (
                <motion.div
                  key={d.codigo}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.01 }}
                >
                  <DisciplinaCard
                    disciplina={d}
                    status={statusMap[d.codigo] || 'bloqueada'}
                    onToggle={toggleDisciplina}
                    loading={loadingApi}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Right: recommendations panel */}
      <div className="w-72 flex-shrink-0 border-l border-white/5 flex flex-col overflow-hidden">
        <div className="px-5 py-5 border-b border-white/5">
          <div className="text-sm font-semibold text-white mb-0.5">Recomendações</div>
          <div className="text-xs text-white/40">Disciplinas desbloqueadas agora</div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {recomendadas.length === 0 ? (
            <div className="text-center py-10 text-white/20 text-sm">
              {concluidas.size === 0
                ? 'Marque disciplinas concluídas para ver recomendações'
                : 'Nenhuma disciplina nova disponível'}
            </div>
          ) : (
            recomendadas.map(d => (
              <motion.div
                key={d.codigo}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                className="card p-3 border border-brand-teal/20"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="font-mono text-[10px] text-brand-teal mb-0.5">{d.codigo}</div>
                    <div className="text-xs font-medium text-white/80 leading-tight">{d.nome}</div>
                    <div className="text-[10px] text-white/30 mt-1">P{d.periodo} · {d.cargaHoraria}h</div>
                  </div>
                  <button
                    onClick={() => handleVerificarMatricula(d.codigo)}
                    className="flex-shrink-0 text-[10px] px-2 py-1 rounded-md bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20 hover:bg-brand-cyan/20 transition-colors"
                  >
                    Verificar
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Verificação result */}
        <AnimatePresence>
          {verificacao && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="mx-4 mb-4 p-3 rounded-xl border border-white/10 bg-surface-600"
            >
              <div className="text-xs font-semibold text-white mb-2 flex items-center justify-between">
                <span>Verificação — {verificacao.codigo}</span>
                <button onClick={() => setVerificacao(null)} className="text-white/30 hover:text-white/60">×</button>
              </div>
              {verificacao.erro ? (
                <div className="text-xs text-red-400">{verificacao.erro}</div>
              ) : (
                <div className={`text-xs font-medium ${verificacao.podeMatricular ? 'text-brand-teal' : 'text-red-400'}`}>
                  {verificacao.podeMatricular ? '✓ Pode matricular' : '✕ Não pode matricular'}
                  {verificacao.mensagem && <div className="text-white/40 mt-1 font-normal">{verificacao.mensagem}</div>}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* CH summary */}
        <div className="px-4 pb-4 pt-2 border-t border-white/5">
          <div className="text-[10px] text-white/30 mb-1">Carga Horária Cursada</div>
          <div className="flex items-end gap-1">
            <span className="text-lg font-display font-bold text-brand-cyan">{stats.cargaCursada}</span>
            <span className="text-xs text-white/30 mb-0.5">/ {stats.cargaTotal}h</span>
          </div>
          <div className="mt-1.5 h-1 bg-surface-600 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-brand-cyan rounded-full"
              animate={{ width: `${stats.cargaTotal ? (stats.cargaCursada / stats.cargaTotal) * 100 : 0}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
