import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const AuthContext = createContext(null)

// Default demo user — no auth endpoint exists on backend yet
const DEMO_USER = {
  id: 1,
  nome: 'Estudante Demo',
  email: 'aluno@currigraph.dev',
  matricula: '2021001',
  periodo: 4,
  // códigos das disciplinas concluídas (1º e 2º período completos)
  concluidas: [
    'F105287', 'F105988', 'F105996', 'F106003', 'H108879',
    'F106011', 'F106020', 'F106038', 'F106046', 'H108607',
  ],
}

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)
  const [loading, setLoading] = useState(true)

  // Restore session from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('currigraph_user')
    if (saved) {
      try { setUser(JSON.parse(saved)) }
      catch { localStorage.removeItem('currigraph_user') }
    }
    setLoading(false)
  }, [])

  const login = useCallback(async (email, senha) => {
    // Simula delay de autenticação
    // TODO: substituir por POST /api/auth/login quando backend implementar
    await new Promise(r => setTimeout(r, 600))
    const u = { ...DEMO_USER, email }
    setUser(u)
    localStorage.setItem('currigraph_user', JSON.stringify(u))
    localStorage.setItem('currigraph_token', 'local-session')
    return u
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('currigraph_user')
    localStorage.removeItem('currigraph_token')
  }, [])

  /**
   * Atualiza as disciplinas concluídas do usuário.
   * Chame após o usuário marcar/desmarcar uma disciplina.
   */
  const updateConcluidas = useCallback((concluidas) => {
    setUser(prev => {
      if (!prev) return prev
      const updated = { ...prev, concluidas }
      localStorage.setItem('currigraph_user', JSON.stringify(updated))
      return updated
    })
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateConcluidas }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}