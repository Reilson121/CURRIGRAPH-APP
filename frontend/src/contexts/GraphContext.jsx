import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react'
import { useDisciplinas } from '../hooks/useDisciplinas'
import { calcularEstatisticas, getDisciplinaStatus } from '../utils/graphUtils'
import { useAuth } from './AuthContext'
import { recomendarProximas, calcularProgresso as fetchProgresso } from '../services/api'

const GraphContext = createContext(null)

export function GraphProvider({ children }) {
  const { user } = useAuth()
  const { disciplinas, prerequisitos, loading, error, usingFallback, refetch } = useDisciplinas()

  // Códigos das disciplinas concluídas do usuário logado
  const concluidas = user?.concluidas || []

  // Disciplinas recomendadas pelo backend (ou fallback local)
  const [proximasDisponiveis, setProximasDisponiveis] = useState([])
  const [progresso, setProgresso] = useState(null)

  // Calcula localmente quais disciplinas estão disponíveis
  const calcProximasLocal = useCallback((discs, prereqs, conc) => {
    return discs.filter(d => getDisciplinaStatus(d.codigo, conc, prereqs) === 'disponivel')
  }, [])

  // Busca recomendações e progresso sempre que as concluídas mudarem
  useEffect(() => {
    if (disciplinas.length === 0) return

    const fetchRecomendacoes = async () => {
      try {
        const [prox, prog] = await Promise.all([
          recomendarProximas(concluidas),
          fetchProgresso(concluidas),
        ])
        setProximasDisponiveis(prox)
        setProgresso(prog)
      } catch {
        // Fallback local quando backend está fora
        const disponiveis = calcProximasLocal(disciplinas, prerequisitos, concluidas)
        setProximasDisponiveis(disponiveis)

        // Calcula progresso localmente
        const stats = calcularEstatisticas(disciplinas, prerequisitos, concluidas)
        setProgresso({
          totalDisciplinas: stats.total,
          concluidasCount:  stats.concluidas,
          percentual:       stats.progresso,
          cargaTotal:       stats.cargaTotal,
          cargaCursada:     stats.cargaCursada,
        })
      }
    }

    fetchRecomendacoes()
  }, [concluidas, disciplinas, prerequisitos, calcProximasLocal])

  // Estatísticas derivadas localmente (rápido, sem round-trip)
  const stats = useMemo(() => {
    return calcularEstatisticas(disciplinas, prerequisitos, concluidas)
  }, [disciplinas, prerequisitos, concluidas])

  const value = {
    disciplinas,
    prerequisitos,
    concluidas,
    stats,
    loading,
    error,
    usingFallback,
    refetch,
    proximasDisponiveis,
    progresso,
  }

  return (
    <GraphContext.Provider value={value}>
      {children}
    </GraphContext.Provider>
  )
}

export const useGraph = () => {
  const ctx = useContext(GraphContext)
  if (!ctx) throw new Error('useGraph must be used inside GraphProvider')
  return ctx
}
