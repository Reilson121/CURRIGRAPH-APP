import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useGraph } from '../contexts/GraphContext'
import { getDisciplinaStatus } from '../utils/graphUtils'

const STATUS_BADGE = {
  concluida: 'badge-cyan',
  disponivel: 'badge-teal',
  bloqueada: 'bg-white/5 text-white/30 border-white/10 badge',
}

const STATUS_LABEL = {
  concluida: 'Concluída',
  disponivel: 'Disponível',
  bloqueada: 'Bloqueada',
}

export default function DisciplinasPage() {
  const { disciplinas, prerequisitos, concluidas } = useGraph()
  const [search, setSearch] = useState('')
  const [filterPeriodo, setFilterPeriodo] = useState('all')
  const [filterTipo, setFilterTipo] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')

  const periodos = [...new Set(disciplinas.map(d => d.periodo))].sort()
  const tipos = [...new Set(disciplinas.map(d => d.tipo))]

  const lista = useMemo(() => {
    return disciplinas
      .map(d => ({
        ...d,
        status: getDisciplinaStatus(d.codigo, concluidas, prerequisitos),
      }))
      .filter(d => {
        if (search && !d.nome.toLowerCase().includes(search.toLowerCase()) && !d.codigo.toLowerCase().includes(search.toLowerCase())) return false
        if (filterPeriodo !== 'all' && String(d.periodo) !== filterPeriodo) return false
        if (filterTipo !== 'all' && d.tipo !== filterTipo) return false
        if (filterStatus !== 'all' && d.status !== filterStatus) return false
        return true
      })
  }, [disciplinas, prerequisitos, concluidas, search, filterPeriodo, filterTipo, filterStatus])

  return (
    <div className="p-6 space-y-4 animate-fade-in">
      {/* Filters */}
      <div className="card p-4 flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar por nome ou código..."
            className="input-field pl-9"
          />
        </div>

        <select value={filterPeriodo} onChange={e => setFilterPeriodo(e.target.value)} className="input-field w-auto">
          <option value="all">Todos os períodos</option>
          {periodos.map(p => <option key={p} value={String(p)}>{p}º Período</option>)}
        </select>

        <select value={filterTipo} onChange={e => setFilterTipo(e.target.value)} className="input-field w-auto">
          <option value="all">Todos os tipos</option>
          {tipos.map(t => <option key={t} value={t}>{TIPO_LABELS[t] || t}</option>)}
        </select>

        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="input-field w-auto">
          <option value="all">Todos os status</option>
          <option value="concluida">Concluídas</option>
          <option value="disponivel">Disponíveis</option>
          <option value="bloqueada">Bloqueadas</option>
        </select>

        <span className="text-xs text-white/30 ml-auto whitespace-nowrap">{lista.length} disciplinas</span>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="grid text-xs font-semibold text-white/40 uppercase tracking-wider px-5 py-3 border-b border-white/5"
          style={{ gridTemplateColumns: '100px 1fr 80px 100px 80px 100px' }}>
          <span>Código</span>
          <span>Disciplina</span>
          <span>Período</span>
          <span>Tipo</span>
          <span>C/H</span>
          <span>Status</span>
        </div>

        <div className="divide-y divide-white/5">
          {lista.map((d, i) => (
            <motion.div
              key={d.codigo}
              className="grid items-center px-5 py-3.5 hover:bg-white/3 transition-colors"
              style={{ gridTemplateColumns: '100px 1fr 80px 100px 80px 100px' }}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.015 }}
            >
              <span className="font-mono text-xs text-brand-cyan">{d.codigo}</span>
              <span className="text-sm text-white font-medium truncate pr-4">{d.nome}</span>
              <span className="text-sm text-white/60">{d.periodo}º</span>
              <span className={`badge ${
                d.tipo === 'N' ? 'badge-cyan' :
                d.tipo === 'H' ? 'badge-teal' :
                d.tipo === 'O' ? 'badge-purple' : 'badge-orange'
              } w-fit`}>{TIPO_LABELS[d.tipo] || d.tipo}</span>
              <span className="text-sm text-white/60">{d.cargaHoraria}h</span>
              <span className={`${STATUS_BADGE[d.status]} w-fit`}>{STATUS_LABEL[d.status]}</span>
            </motion.div>
          ))}
        </div>

        {lista.length === 0 && (
          <div className="text-center py-12 text-white/30 text-sm">
            Nenhuma disciplina encontrada com os filtros selecionados.
          </div>
        )}
      </div>
    </div>
  )
}