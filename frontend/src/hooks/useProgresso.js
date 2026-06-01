import { useState, useCallback } from 'react'
import { recomendarProximas, calcularProgresso, verificarMatricula } from '../services/api'
import { getDisciplinaStatus, calcularEstatisticas } from '../utils/graphUtils'
import { DISCIPLINAS, PREREQUISITOS } from '../mocks/data'

/**
 * Gerencia progresso acadêmico e recomendações via backend.
 * Fallback local quando o backend estiver offline.
 */
export function useProgresso(concluidas = [], disciplinas = null, prerequisitos = null) {
  const [proximas, setProximas]       = useState([])
  const [progresso, setProgresso]     = useState(null)
  const [verificacao, setVerificacao] = useState(null)
  const [loading, setLoading]         = useState(false)
  const [error, setError]             = useState(null)

  const getDiscs  = () => disciplinas  || DISCIPLINAS
  const getPrereqs = () => prerequisitos || PREREQUISITOS

  const calcProximasLocal = useCallback((conc) => {
    const discs   = getDiscs()
    const prereqs = getPrereqs()
    return discs.filter(d => getDisciplinaStatus(d.codigo, conc, prereqs) === 'disponivel')
  }, [disciplinas, prerequisitos])

  const calcProgressoLocal = useCallback((conc) => {
    const discs   = getDiscs()
    const prereqs = getPrereqs()
    const stats   = calcularEstatisticas(discs, prereqs, conc)
    return {
      totalDisciplinas: stats.total,
      concluidasCount:  stats.concluidas,
      percentual:       stats.progresso,
      cargaTotal:       stats.cargaTotal,
      cargaCursada:     stats.cargaCursada,
    }
  }, [disciplinas, prerequisitos])

  const fetchProximas = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await recomendarProximas(concluidas)
      setProximas(data)
    } catch (err) {
      console.warn('[useProgresso] Fallback local para proximas:', err.message)
      setProximas(calcProximasLocal(concluidas))
    } finally {
      setLoading(false)
    }
  }, [concluidas, calcProximasLocal])

  const fetchProgresso = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await calcularProgresso(concluidas)
      setProgresso(data)
    } catch (err) {
      console.warn('[useProgresso] Fallback local para progresso:', err.message)
      setProgresso(calcProgressoLocal(concluidas))
    } finally {
      setLoading(false)
    }
  }, [concluidas, calcProgressoLocal])

  const checarMatricula = useCallback(async (codigo) => {
    setLoading(true)
    setError(null)
    try {
      const data = await verificarMatricula(codigo, concluidas)
      setVerificacao(data)
      return data
    } catch (err) {
      console.warn('[useProgresso] Fallback local para verificarMatricula:', err.message)
      const discs   = getDiscs()
      const prereqs = getPrereqs()
      const status  = getDisciplinaStatus(codigo, concluidas, prereqs)
      const result  = {
        codigo,
        podeMatricular: status === 'disponivel',
        status,
        prerequisitosNaoConcluidos: prereqs
          .filter(p => p.destino === codigo && !concluidas.includes(p.origem))
          .map(p => p.origem),
      }
      setVerificacao(result)
      return result
    } finally {
      setLoading(false)
    }
  }, [concluidas, disciplinas, prerequisitos])

  return {
    proximas, progresso, verificacao,
    loading, error,
    fetchProximas, fetchProgresso, checarMatricula,
  }
}
