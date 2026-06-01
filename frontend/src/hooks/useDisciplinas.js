import { useState, useEffect, useCallback } from 'react'
import { listarDisciplinas } from '../services/api'
import { DISCIPLINAS, PREREQUISITOS } from '../mocks/data'

/**
 * Busca todas as disciplinas do backend e deriva a lista de pré-requisitos.
 * Se o backend estiver offline, usa os dados mock locais como fallback.
 *
 * O backend retorna cada Disciplina com `codigosPrerequisitos: string[]`.
 * Aqui transformamos: para cada D com prereqs [P1, P2],
 * geramos { origem: P1, destino: D } e { origem: P2, destino: D }.
 */
export function useDisciplinas() {
  const [disciplinas, setDisciplinas]   = useState([])
  const [prerequisitos, setPrerequisitos] = useState([])
  const [loading, setLoading]           = useState(true)
  const [error, setError]               = useState(null)
  const [usingFallback, setUsingFallback] = useState(false)

  const buildEdgesFromBackend = (data) => {
    const edges = []
    data.forEach(d => {
      if (d.codigosPrerequisitos?.length) {
        d.codigosPrerequisitos.forEach(pre => {
          edges.push({ origem: pre, destino: d.codigo })
        })
      }
    })
    return edges
  }

  const applyFallback = useCallback(() => {
    // Enriquecer dados mock: adicionar codigosPrerequisitos para compatibilidade
    const normalized = DISCIPLINAS.map(d => ({
      ...d,
      codigosPrerequisitos: PREREQUISITOS
        .filter(p => p.destino === d.codigo)
        .map(p => p.origem),
    }))
    setDisciplinas(normalized)
    setPrerequisitos(PREREQUISITOS)
    setUsingFallback(true)
  }, [])

  const fetch = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await listarDisciplinas()
      setDisciplinas(data)
      setPrerequisitos(buildEdgesFromBackend(data))
      setUsingFallback(false)
    } catch (err) {
      console.warn('[useDisciplinas] Backend indisponível — usando dados locais:', err.message)
      applyFallback()
      // Não propaga o erro: fallback garante que a UI funcione normalmente
    } finally {
      setLoading(false)
    }
  }, [applyFallback])

  useEffect(() => { fetch() }, [fetch])

  return { disciplinas, prerequisitos, loading, error, usingFallback, refetch: fetch }
}
