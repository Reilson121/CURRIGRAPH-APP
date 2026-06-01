import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../contexts/AuthContext'
import { useGraph } from '../../contexts/GraphContext'

const NAV_ITEMS = [
  { to: '/dashboard', icon: GridIcon, label: 'Dashboard' },
  { to: '/grafo', icon: GraphIcon, label: 'Grafo Curricular' },
  { to: '/disciplinas', icon: BookIcon, label: 'Disciplinas' },
  { to: '/ordenacao', icon: SortIcon, label: 'Ord. Topológica' },
  { to: '/execucao', icon: PlayIcon, label: 'Execução Visual' },
  { to: '/hierarquia', icon: TreeIcon, label: 'Hierarquia DFS' },
  { to: '/gargalos', icon: AlertIcon, label: 'Análise de Gargalos' },
  { to: '/simulacao', icon: SimIcon, label: 'Simulação Acadêmica' },
  { to: '/ciclos', icon: CycleIcon, label: 'Detecção de Ciclos' },
  { to: '/sobre', icon: InfoIcon, label: 'Sobre o Projeto' },
]

export default function Sidebar() {
  const { user, logout } = useAuth()
  const { stats } = useGraph()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside className="w-[210px] flex-shrink-0 h-screen flex flex-col bg-surface-800 border-r border-white/5">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-brand-cyan/15 border border-brand-cyan/30 flex items-center justify-center">
            <GraphIcon className="w-5 h-5 text-brand-cyan" />
          </div>
          <div>
            <div className="font-display font-bold text-white text-[15px] leading-none">CurriGraph</div>
            <div className="text-[11px] text-white/40 mt-0.5">Sistema Acadêmico</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <div className="space-y-0.5">
          {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group relative
                ${isActive
                  ? 'bg-brand-cyan/10 text-brand-cyan'
                  : 'text-white/50 hover:text-white/80 hover:bg-white/5'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20"
                      transition={{ type: 'spring', bounce: 0.15, duration: 0.3 }}
                    />
                  )}
                  <Icon className={`w-4 h-4 relative z-10 flex-shrink-0 ${isActive ? 'text-brand-cyan' : ''}`} />
                  <span className="relative z-10 leading-none">{label}</span>
                  {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-cyan relative z-10" />}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* User footer */}
      <div className="px-3 pb-4 pt-2 border-t border-white/5">
        {/* Progress bar */}
        <div className="px-3 py-2.5 rounded-lg bg-surface-700 mb-2">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 rounded-full bg-brand-cyan/20 border border-brand-cyan/30 flex items-center justify-center text-[10px] font-bold text-brand-cyan flex-shrink-0">
              {user?.nome?.charAt(0) || 'U'}
            </div>
            <span className="text-xs font-medium text-white/80 truncate">{user?.nome || 'Usuário'}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1 bg-surface-500 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-brand-cyan rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${stats.progresso}%` }}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </div>
            <span className="text-[10px] text-white/40 font-mono">{stats.progresso}%</span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-white/40 hover:text-red-400 hover:bg-red-500/5 transition-all duration-150"
        >
          <LogoutIcon className="w-4 h-4" />
          <span>Sair</span>
        </button>
      </div>
    </aside>
  )
}

// ---- Inline SVG icons ----
function GridIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  )
}

function GraphIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="5" cy="12" r="2.5" /><circle cx="19" cy="6" r="2.5" /><circle cx="19" cy="18" r="2.5" />
      <line x1="7.5" y1="11" x2="16.5" y2="7" /><line x1="7.5" y1="13" x2="16.5" y2="17" />
    </svg>
  )
}

function BookIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 19.5A2.5 2.5 0 016.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
    </svg>
  )
}

function SortIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 6h18M7 12h10M11 18h2" />
    </svg>
  )
}

function PlayIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" /><polygon points="10,8 16,12 10,16" fill="currentColor" stroke="none" />
    </svg>
  )
}

function TreeIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="4" r="2" /><circle cx="5" cy="20" r="2" /><circle cx="19" cy="20" r="2" />
      <line x1="12" y1="6" x2="12" y2="12" /><line x1="12" y1="12" x2="5" y2="18" /><line x1="12" y1="12" x2="19" y2="18" />
    </svg>
  )
}

function AlertIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  )
}

function SimIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" />
    </svg>
  )
}

function CycleIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M23 4v6h-6" /><path d="M1 20v-6h6" />
      <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
    </svg>
  )
}

function InfoIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="8" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="12" y1="12" x2="12" y2="16" />
    </svg>
  )
}

function LogoutIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  )
}