import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'

export default function LoginPage() {
  const [email, setEmail] = useState('joao.silva@unifei.edu.br')
  const [senha, setSenha] = useState('••••••••')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      await login(email, senha)
      navigate('/dashboard')
    } catch {
      setError('Credenciais inválidas. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-surface-900">
      {/* GRID BACKGROUND */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,229,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.12) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      {/* GLOW EFFECTS */}
      <div className="absolute top-[-120px] left-[-120px] w-[420px] h-[420px] rounded-full bg-brand-cyan/10 blur-3xl" />
      <div className="absolute bottom-[-140px] right-[-100px] w-[420px] h-[420px] rounded-full bg-brand-teal/10 blur-3xl" />

      {/* CONTENT */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6">
        <div className="w-full max-w-7xl grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}
          <motion.div
            className="hidden lg:flex flex-col items-center justify-center"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <GraphIllustration />

            <div className="mt-10 text-center">
              <h1 className="font-display text-4xl font-bold text-white">
                CurriGraph
              </h1>

              <p className="mt-3 text-brand-cyan font-medium text-lg">
                Análise Curricular Inteligente
              </p>

              <p className="mt-2 text-white/40 text-sm">
                Grafos Dirigidos · Ordenação Topológica · DFS · Kahn
              </p>
            </div>
          </motion.div>

          {/* LOGIN CARD */}
          <motion.div
            className="w-full max-w-md mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="card p-8 backdrop-blur-xl bg-surface-800/80 border border-white/10 shadow-2xl">

              {/* LOGO */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-brand-cyan/10 border border-brand-cyan/30 flex items-center justify-center shadow-glow-cyan">
                  <svg
                    className="w-7 h-7 text-brand-cyan"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <circle cx="5" cy="12" r="2.5" />
                    <circle cx="19" cy="6" r="2.5" />
                    <circle cx="19" cy="18" r="2.5" />
                    <line x1="7.5" y1="11" x2="16.5" y2="7" />
                    <line x1="7.5" y1="13" x2="16.5" y2="17" />
                  </svg>
                </div>

                <div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    CurriGraph
                  </h2>

                  <p className="text-sm text-white/40">
                    Sistema Acadêmico v2.0
                  </p>
                </div>
              </div>

              {/* TITLE */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-white">
                  Acesso Institucional
                </h3>

                <p className="text-sm text-white/40 mt-1">
                  Entre com suas credenciais acadêmicas
                </p>
              </div>

              {/* FORM */}
              <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                  <label className="label mb-2 block">
                    Email Institucional
                  </label>

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seuemail@universidade.edu.br"
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="label mb-2 block">
                    Senha
                  </label>

                  <input
                    type="password"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    placeholder="••••••••"
                    className="input-field"
                    required
                  />
                </div>

                {error && (
                  <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary py-3 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? 'Entrando...' : 'Entrar no Sistema'}
                </button>
              </form>

              {/* STATS */}
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/5 pt-6">
                {[
                  { value: '45', label: 'Disciplinas' },
                  { value: '9', label: 'Períodos' },
                  { value: '4', label: 'Algoritmos' },
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <div className="font-display text-2xl font-bold text-brand-cyan">
                      {item.value}
                    </div>

                    <div className="mt-1 text-xs text-white/40">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

function GraphIllustration() {
  const nodes = [
    { cx: 180, cy: 80, delay: 0 },
    { cx: 80, cy: 210, delay: 0.1 },
    { cx: 280, cy: 210, delay: 0.2 },
    { cx: 120, cy: 360, delay: 0.3 },
    { cx: 240, cy: 360, delay: 0.4 },
    { cx: 180, cy: 500, delay: 0.5 },
  ]

  const edges = [
    [180, 80, 80, 210],
    [180, 80, 280, 210],
    [80, 210, 120, 360],
    [280, 210, 240, 360],
    [120, 360, 180, 500],
    [240, 360, 180, 500],
  ]

  return (
    <svg width="360" height="560" viewBox="0 0 360 560">

      {/* EDGES */}
      {edges.map(([x1, y1, x2, y2], i) => (
        <motion.line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="rgba(0,229,255,0.25)"
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: 0.7,
            delay: 0.4 + i * 0.08,
          }}
        />
      ))}

      {/* NODES */}
      {nodes.map((node, i) => (
        <motion.g
          key={i}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 0.5,
            delay: node.delay + 0.2,
          }}
        >
          <circle
            cx={node.cx}
            cy={node.cy}
            r={24}
            fill="rgba(0,229,255,0.05)"
            stroke="rgba(0,229,255,0.55)"
            strokeWidth="2"
          />

          <circle
            cx={node.cx}
            cy={node.cy}
            r={6}
            fill="rgba(0,229,255,0.85)"
          />

          <motion.circle
            cx={node.cx}
            cy={node.cy}
            r={24}
            fill="none"
            stroke="rgba(0,229,255,0.18)"
            strokeWidth="10"
            animate={{
              r: [24, 34, 24],
              opacity: [0.4, 0, 0.4],
            }}
            transition={{
              duration: 2.8,
              delay: node.delay,
              repeat: Infinity,
            }}
          />
        </motion.g>
      ))}
    </svg>
  )
}