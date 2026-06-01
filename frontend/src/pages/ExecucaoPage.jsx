import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GraphCanvas from '../components/graph/GraphCanvas'
import { useGraph } from '../contexts/GraphContext'
import { kahnSteps, dfsSteps } from '../utils/graphUtils'

const SPEEDS = { Lento: 1800, Normal: 900, Rápido: 350 }

export default function ExecucaoPage() {
  const { disciplinas, prerequisitos, concluidas } = useGraph()
  const [algorithm, setAlgorithm] = useState('kahn')
  const [stepIndex, setStepIndex] = useState(0)
  const [running, setRunning] = useState(false)
  const [speed, setSpeed] = useState('Normal')
  const intervalRef = useRef(null)

  const { steps } = useMemo(() => {
    if (algorithm === 'kahn') return kahnSteps(disciplinas, prerequisitos)
    return dfsSteps(disciplinas, prerequisitos)
  }, [algorithm, disciplinas, prerequisitos])

  const currentStep = steps[stepIndex] || steps[0]

  const stop = useCallback(() => {
    clearInterval(intervalRef.current)
    setRunning(false)
  }, [])

  const next = useCallback(() => {
    setStepIndex(i => {
      if (i >= steps.length - 1) { stop(); return i }
      return i + 1
    })
  }, [steps.length, stop])

  const start = useCallback(() => {
    if (stepIndex >= steps.length - 1) setStepIndex(0)
    setRunning(true)
  }, [stepIndex, steps.length])

  const reset = useCallback(() => {
    stop()
    setStepIndex(0)
  }, [stop])

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setStepIndex(i => {
          if (i >= steps.length - 1) { stop(); return i }
          return i + 1
        })
      }, SPEEDS[speed])
    }
    return () => clearInterval(intervalRef.current)
  }, [running, speed, steps.length, stop])

  // Switch algorithm resets
  const switchAlgorithm = (alg) => {
    stop()
    setAlgorithm(alg)
    setStepIndex(0)
  }

  const isKahn = algorithm === 'kahn'
  const progress = steps.length > 1 ? (stepIndex / (steps.length - 1)) * 100 : 0

  return (
    <div className="h-full flex overflow-hidden">
      {/* Main area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Controls bar */}
        <div className="px-5 py-4 border-b border-white/5 flex-shrink-0">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="font-display font-bold text-lg text-white">Execução Visual dos Algoritmos</h2>
              <p className="text-sm text-white/40">
                Visualização passo a passo do {isKahn ? 'Algoritmo de Kahn' : 'DFS (Busca em Profundidade)'}
              </p>
            </div>
            {/* Algorithm toggle */}
            <div className="flex bg-surface-700 rounded-xl p-1 border border-white/5">
              {[['kahn', 'Kahn (BFS)'], ['dfs', 'DFS']].map(([alg, label]) => (
                <button
                  key={alg}
                  onClick={() => switchAlgorithm(alg)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    algorithm === alg
                      ? 'bg-brand-cyan text-surface-900 shadow'
                      : 'text-white/50 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Playback controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={running ? stop : start}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                running
                  ? 'bg-surface-600 text-white border border-white/10 hover:bg-surface-500'
                  : 'bg-brand-cyan text-surface-900 hover:bg-brand-cyan/90'
              }`}
            >
              {running ? (
                <><PauseIcon /> Pausar</>
              ) : (
                <><PlayIcon /> {stepIndex > 0 && stepIndex < steps.length - 1 ? 'Continuar' : 'Iniciar'}</>
              )}
            </button>

            <button
              onClick={next}
              disabled={stepIndex >= steps.length - 1}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm bg-surface-700 border border-white/10 text-white/70 hover:text-white hover:bg-surface-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <SkipIcon /> Próximo
            </button>

            <button
              onClick={reset}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm bg-surface-700 border border-white/10 text-white/70 hover:text-white hover:bg-surface-600 transition-all"
            >
              <ResetIcon /> Reiniciar
            </button>

            <div className="flex items-center gap-2 ml-auto">
              <span className="text-xs text-white/40">Velocidade:</span>
              <select
                value={speed}
                onChange={e => setSpeed(e.target.value)}
                className="input-field py-1.5 text-xs w-auto"
              >
                <option>Lento</option>
                <option>Normal</option>
                <option>Rápido</option>
              </select>
              <span className="text-xs text-white/30 font-mono">Passo {stepIndex + 1}/{steps.length}</span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-3 h-1 bg-surface-600 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-brand-cyan rounded-full"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Step description */}
        <AnimatePresence mode="wait">
          <motion.div
            key={stepIndex}
            className="mx-5 mt-3 px-4 py-3 rounded-xl bg-brand-cyan/5 border border-brand-cyan/20 text-sm text-brand-cyan/90 font-medium flex items-center gap-2 flex-shrink-0"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
          >
            <span className="text-brand-cyan/50">→</span>
            {currentStep?.descricao}
          </motion.div>
        </AnimatePresence>

        {/* Graph */}
        <div className="flex-1 mx-5 my-3 rounded-xl overflow-hidden bg-surface-900/50 border border-white/5">
          <GraphCanvas
            disciplinas={disciplinas}
            prerequisitos={prerequisitos}
            concluidas={[]}
            showStatus={false}
            algorithmStep={currentStep}
            showMinimap={false}
            className="w-full h-full"
          />
        </div>
      </div>

      {/* Right panel */}
      <div className="w-72 border-l border-white/5 bg-surface-800 flex flex-col overflow-hidden flex-shrink-0">
        <div className="p-4 border-b border-white/5 font-display font-bold text-white flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
          Estado Atual
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Queue / Stack */}
          <div className="card p-4">
            <div className="label mb-3">{isKahn ? '🗂 Fila (Queue)' : '📚 Pilha (Stack)'}</div>
            {(isKahn ? (currentStep?.fila || []) : (currentStep?.pilha || [])).length === 0 ? (
              <p className="text-xs text-white/30">Vazia</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {(isKahn ? (currentStep?.fila || []) : [...(currentStep?.pilha || [])].reverse()).map((c, i) => (
                  <motion.span
                    key={`${c}-${i}`}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="font-mono text-[10px] px-2 py-1 rounded-md bg-brand-teal/15 text-brand-teal border border-brand-teal/20"
                  >
                    {c.slice(-4)}
                  </motion.span>
                ))}
              </div>
            )}
          </div>

          {/* Visited */}
          <div className="card p-4">
            <div className="label mb-3">✓ Vértices Visitados</div>
            {(currentStep?.visitados || []).length === 0 ? (
              <p className="text-xs text-white/30">Nenhum vértice visitado ainda</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {(currentStep?.visitados || []).map((c, i) => (
                  <span key={c} className="font-mono text-[10px] px-2 py-1 rounded-md bg-purple-500/15 text-purple-400 border border-purple-500/20">
                    {c.slice(-4)}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Topological order */}
          <div className="card p-4">
            <div className="label mb-3">⟶ Ordenação Topológica</div>
            {(currentStep?.ordemTopologica || currentStep?.ordemFinal || []).length === 0 ? (
              <p className="text-xs text-white/30">A ordenação será construída durante a execução</p>
            ) : (
              <div className="space-y-1">
                {(currentStep?.ordemTopologica || currentStep?.ordemFinal || []).map((c, i) => {
                  const d = disciplinas.find(x => x.codigo === c)
                  return (
                    <motion.div
                      key={c}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-2 text-xs"
                    >
                      <span className="w-5 h-5 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-[9px] font-bold text-brand-cyan">{i + 1}</span>
                      <span className="font-mono text-brand-cyan/70">{c.slice(-4)}</span>
                      <span className="text-white/40 truncate">{d?.nome.split(' ').slice(0, 3).join(' ')}</span>
                    </motion.div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Legend */}
          <div className="card p-4">
            <div className="label mb-3">Legenda</div>
            <div className="space-y-2">
              {[
                { color: 'bg-brand-cyan', label: 'Vértice atual' },
                { color: 'bg-brand-teal', label: 'Na ordenação / fila' },
                { color: 'bg-purple-500', label: 'Visitado' },
                { color: 'bg-surface-500', label: 'Não visitado' },
              ].map(({ color, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${color}`} />
                  <span className="text-xs text-white/50">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PlayIcon() { return <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg> }
function PauseIcon() { return <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg> }
function SkipIcon() { return <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 16,12 5,21"/><line x1="19" y1="5" x2="19" y2="19" stroke="currentColor" strokeWidth="2"/></svg> }
function ResetIcon() { return <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 4v6h-6"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></svg> }