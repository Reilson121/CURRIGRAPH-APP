import axios from 'axios'

// ─── Axios instance ──────────────────────────────────────────────────────────
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

// Request interceptor
api.interceptors.request.use(config => {
  const token = localStorage.getItem('currigraph_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Response interceptor
api.interceptors.response.use(
  res => res.data,
  err => {
    const status = err.response?.status
    if (status === 401) {
      localStorage.removeItem('currigraph_token')
      localStorage.removeItem('currigraph_user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// ─── Disciplinas ─────────────────────────────────────────────────────────────
// GET /api/disciplinas  → Disciplina[]
export const listarDisciplinas = () => api.get('/disciplinas')

// GET /api/disciplinas/:codigo  → Disciplina
export const buscarDisciplina = (codigo) => api.get(`/disciplinas/${codigo}`)

// GET /api/disciplinas/periodo/:periodo  → Disciplina[]
export const listarPorPeriodo = (periodo) => api.get(`/disciplinas/periodo/${periodo}`)

// GET /api/disciplinas/tipo/:tipo  → Disciplina[]
// tipo: NUCLEO | HUMANIDADES | OPTATIVA | EXTENSIONISTA
export const listarPorTipo = (tipo) => api.get(`/disciplinas/tipo/${tipo}`)

// GET /api/disciplinas/:codigo/prerequisitos-transitivos  → Disciplina[]
export const prerequisitosTransitivos = (codigo) =>
  api.get(`/disciplinas/${codigo}/prerequisitos-transitivos`)

// GET /api/disciplinas/ordem-topologica  → Disciplina[]
export const ordemTopologica = () => api.get('/disciplinas/ordem-topologica')

// GET /api/disciplinas/fluxo-por-periodo  → Record<number, Disciplina[]>
export const fluxoPorPeriodo = () => api.get('/disciplinas/fluxo-por-periodo')

// GET /api/disciplinas/estatisticas  → Estatisticas
export const estatisticasCurriculo = () => api.get('/disciplinas/estatisticas')

// POST /api/disciplinas/reconstruir-grafo  → string
export const reconstruirGrafo = () => api.post('/disciplinas/reconstruir-grafo')

// ─── Recomendação ─────────────────────────────────────────────────────────────
// POST /api/recomendacao/proximas  body: string[]  → Disciplina[]
export const recomendarProximas = (codigosCursados) =>
  api.post('/recomendacao/proximas', codigosCursados)

// POST /api/recomendacao/proximas/tipo?tipo=NUCLEO  body: string[]  → Disciplina[]
export const recomendarPorTipo = (codigosCursados, tipo) =>
  api.post(`/recomendacao/proximas/tipo?tipo=${tipo}`, codigosCursados)

// POST /api/recomendacao/verificar/:codigo  body: string[]  → VerificacaoMatricula
export const verificarMatricula = (codigo, codigosCursados) =>
  api.post(`/recomendacao/verificar/${codigo}`, codigosCursados)

// POST /api/recomendacao/progresso  body: string[]  → Progresso
export const calcularProgresso = (codigosCursados) =>
  api.post('/recomendacao/progresso', codigosCursados)

export default api