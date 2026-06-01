import { useState, useEffect, useCallback } from 'react'
import { ordemTopologica, fluxoPorPeriodo } from '../services/api'
import { kahnSteps } from '../utils/graphUtils'
import { DISCIPLINAS, PREREQUISITOS } from '../mocks/data'

/**
 * Busca a ordenação topológica via backend (Kahn).
 * Fallback: calcula localmente com kahnSteps quando o backend estiver offline.
 */
export function useOrdenacao() {
  const [ordem, setOrdem]     = useState([])
  const [fluxo, setFluxo]     = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  const applyFallback = useCallback((disciplinas, prerequisitos) => {
    const { ordemFinal } = kahnSteps(disciplinas, prerequisitos)
    const disciplinaMap = {}
    disciplinas.forEach(d => { disciplinaMap[d.codigo] = d })

    const ordemDisciplinas = ordemFinal.map(c => disciplinaMap[c]).filter(Boolean)
    setOrdem(ordemDisciplinas)

    // Build fluxo por periodo
    const fluxoLocal = {}
    disciplinas.forEach(d => {
      if (!fluxoLocal[d.periodo]) fluxoLocal[d.periodo] = []
      fluxoLocal[d.periodo].push(d)
    })
    setFluxo(fluxoLocal)
  }, [])

  const fetch = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [ordemData, fluxoData] = await Promise.all([
        ordemTopologica(),
        fluxoPorPeriodo(),
      ])
      setOrdem(ordemData)
      setFluxo(fluxoData)
    } catch (err) {
      console.warn('[useOrdenacao] Backend indisponível, calculando localmente:', err.message)
      applyFallback(DISCIPLINAS, PREREQUISITOS)
    } finally {
      setLoading(false)
    }
  }, [applyFallback])

  useEffect(() => { fetch() }, [fetch])

  return { ordem, fluxo, loading, error, refetch: fetch }
}
