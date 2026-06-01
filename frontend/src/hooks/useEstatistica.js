import { useMemo } from 'react'
import { useGraph } from '../contexts/GraphContext'
import { calcularEstatisticas, identificarGargalos, detectarCiclos } from '../utils/graphUtils'

/**
 * Hook para estatísticas derivadas do grafo curricular.
 * Usa dados do GraphContext (backend ou fallback local).
 */
export function useEstatistica() {
  const { disciplinas, prerequisitos, concluidas } = useGraph()

  const stats = useMemo(
    () => calcularEstatisticas(disciplinas, prerequisitos, concluidas),
    [disciplinas, prerequisitos, concluidas]
  )

  const gargalos = useMemo(
    () => identificarGargalos(disciplinas, prerequisitos),
    [disciplinas, prerequisitos]
  )

  const ciclos = useMemo(
    () => detectarCiclos(disciplinas, prerequisitos),
    [disciplinas, prerequisitos]
  )

  return { stats, gargalos, ciclos }
}
