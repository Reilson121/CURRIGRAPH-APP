import { Handle, Position } from '@xyflow/react'
import { TIPO_LABELS } from '../../mocks/data'

const STATUS_STYLES = {
  concluida: {
    border: 'border-brand-cyan/70',
    bg: 'bg-brand-cyan/10',
    text: 'text-brand-cyan',
    ring: 'ring-brand-cyan/30',
    dot: 'bg-brand-cyan',
  },
  disponivel: {
    border: 'border-brand-teal/60',
    bg: 'bg-brand-teal/10',
    text: 'text-brand-teal',
    ring: 'ring-brand-teal/20',
    dot: 'bg-brand-teal',
  },
  bloqueada: {
    border: 'border-white/10',
    bg: 'bg-surface-600/60',
    text: 'text-white/30',
    ring: '',
    dot: 'bg-white/20',
  },
  default: {
    border: 'border-white/10',
    bg: 'bg-surface-600/80',
    text: 'text-white/70',
    ring: '',
    dot: 'bg-white/30',
  },
}

const NODE_CLASS_STYLES = {
  active: {
    border: 'border-brand-cyan',
    bg: 'bg-brand-cyan/20',
    text: 'text-brand-cyan',
    extra: 'node-active ring-2 ring-brand-cyan/40',
  },
  visited: {
    border: 'border-purple-500/70',
    bg: 'bg-purple-500/15',
    text: 'text-purple-400',
    extra: '',
  },
  queued: {
    border: 'border-brand-teal/70',
    bg: 'bg-brand-teal/15',
    text: 'text-brand-teal',
    extra: '',
  },
  ordered: {
    border: 'border-blue-400/70',
    bg: 'bg-blue-400/10',
    text: 'text-blue-400',
    extra: '',
  },
  default: null,
}

export default function CurricularNode({ data }) {
  const { codigo, nome, periodo, tipo, cargaHoraria, status = 'default', nodeClass = 'default', grau } = data

  const nodeStyle = nodeClass !== 'default' && NODE_CLASS_STYLES[nodeClass]
    ? NODE_CLASS_STYLES[nodeClass]
    : STATUS_STYLES[status] || STATUS_STYLES.default

  const nomeShort = nome.split(' ').slice(0, 4).join(' ')
  const showGrau = grau !== null && grau !== undefined

  return (
    <div
      className={`
        relative w-[130px] rounded-full border-2 flex flex-col items-center justify-center
        text-center select-none cursor-pointer transition-all duration-200
        ${nodeStyle.border} ${nodeStyle.bg} ${nodeStyle.text} ${nodeStyle.extra || ''}
        hover:scale-105 hover:shadow-glow-sm
      `}
      style={{ width: 120, height: 120, padding: '12px 8px' }}
    >
      {/* Handles */}
      <Handle type="target" position={Position.Left} className="!w-2 !h-2 !bg-white/20 !border-white/30" />
      <Handle type="source" position={Position.Right} className="!w-2 !h-2 !bg-white/20 !border-white/30" />

      {/* Content */}
      <div className="font-mono text-[10px] font-bold opacity-60 leading-none mb-1">{codigo}</div>
      <div className={`text-[9px] font-semibold leading-tight text-center ${nodeStyle.text}`} style={{ maxHeight: 40, overflow: 'hidden' }}>
        {nomeShort}
      </div>
      <div className="mt-1 text-[9px] opacity-50">
        P{periodo} · {cargaHoraria}h
      </div>

      {showGrau && (
        <div className="mt-1 text-[9px] font-mono">
          grau: <span className="font-bold">{grau}</span>
        </div>
      )}

      {/* Status dot */}
      {status === 'concluida' && (
        <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-brand-cyan flex items-center justify-center shadow-glow-cyan">
          <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-surface-900" fill="currentColor">
            <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
          </svg>
        </div>
      )}
    </div>
  )
}