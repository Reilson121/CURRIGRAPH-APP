// graphUtils.js — all graph algorithms are pure functions; no mock imports

/**
 * Build adjacency list from disciplines and prerequisites
 */
export function buildAdjacencyList(disciplinas, prerequisitos) {
  const adj = {}
  disciplinas.forEach(d => { adj[d.codigo] = [] })
  prerequisitos.forEach(({ origem, destino }) => {
    if (adj[origem]) adj[origem].push(destino)
  })
  return adj
}

/**
 * Calculate in-degree for each node
 */
export function calcularGrausEntrada(disciplinas, prerequisitos) {
  const graus = {}
  disciplinas.forEach(d => { graus[d.codigo] = 0 })
  prerequisitos.forEach(({ destino }) => {
    graus[destino] = (graus[destino] || 0) + 1
  })
  return graus
}

/**
 * Kahn's algorithm - returns step-by-step execution
 */
export function kahnSteps(disciplinas, prerequisitos) {
  const adj = buildAdjacencyList(disciplinas, prerequisitos)
  const graus = calcularGrausEntrada(disciplinas, prerequisitos)
  const steps = []
  const fila = []
  const ordemFinal = []
  const grausLocal = { ...graus }

  steps.push({
    tipo: 'init',
    descricao: 'Inicialização: calculando graus de entrada de cada vértice',
    graus: { ...grausLocal },
    fila: [],
    visitados: [],
    ordemTopologica: [],
    noAtual: null,
  })

  disciplinas.forEach(d => {
    if (grausLocal[d.codigo] === 0) fila.push(d.codigo)
  })

  steps.push({
    tipo: 'fila_init',
    descricao: `Adicionando à fila disciplinas sem pré-requisitos (grau 0): ${fila.map(c => shortName(c, disciplinas)).join(', ')}`,
    graus: { ...grausLocal },
    fila: [...fila],
    visitados: [],
    ordemTopologica: [],
    noAtual: null,
  })

  const visitados = []

  while (fila.length > 0) {
    const atual = fila.shift()
    visitados.push(atual)
    ordemFinal.push(atual)

    steps.push({
      tipo: 'processar',
      descricao: `Processando: ${shortName(atual, disciplinas)} (removido da fila)`,
      graus: { ...grausLocal },
      fila: [...fila],
      visitados: [...visitados],
      ordemTopologica: [...ordemFinal],
      noAtual: atual,
    })

    const vizinhos = adj[atual] || []
    vizinhos.forEach(viz => {
      grausLocal[viz]--
      if (grausLocal[viz] === 0) {
        fila.push(viz)
        steps.push({
          tipo: 'decrementar',
          descricao: `Decrementando grau de ${shortName(viz, disciplinas)}: agora ${grausLocal[viz]} → adicionado à fila`,
          graus: { ...grausLocal },
          fila: [...fila],
          visitados: [...visitados],
          ordemTopologica: [...ordemFinal],
          noAtual: viz,
        })
      }
    })
  }

  steps.push({
    tipo: 'fim',
    descricao: `Ordenação concluída! ${ordemFinal.length} disciplinas ordenadas topologicamente.`,
    graus: { ...grausLocal },
    fila: [],
    visitados: [...visitados],
    ordemTopologica: [...ordemFinal],
    noAtual: null,
  })

  return { steps, ordemFinal }
}

/**
 * DFS topological sort - returns step-by-step execution
 */
export function dfsSteps(disciplinas, prerequisitos) {
  const adj = buildAdjacencyList(disciplinas, prerequisitos)
  const steps = []
  const visitados = new Set()
  const pilha = []

  steps.push({
    tipo: 'init',
    descricao: 'DFS: iniciando busca em profundidade para ordenação topológica',
    visitados: [],
    pilha: [],
    noAtual: null,
  })

  function dfs(codigo) {
    visitados.add(codigo)
    steps.push({
      tipo: 'visitar',
      descricao: `Visitando: ${shortName(codigo, disciplinas)}`,
      visitados: [...visitados],
      pilha: [...pilha],
      noAtual: codigo,
    })

    const vizinhos = adj[codigo] || []
    vizinhos.forEach(viz => {
      if (!visitados.has(viz)) dfs(viz)
    })

    pilha.push(codigo)
    steps.push({
      tipo: 'empilhar',
      descricao: `Empilhando: ${shortName(codigo, disciplinas)} (todos adjacentes visitados)`,
      visitados: [...visitados],
      pilha: [...pilha],
      noAtual: codigo,
    })
  }

  disciplinas.forEach(d => {
    if (!visitados.has(d.codigo)) dfs(d.codigo)
  })

  const ordemFinal = [...pilha].reverse()

  steps.push({
    tipo: 'fim',
    descricao: `DFS concluído! Ordem topológica: ${ordemFinal.slice(0, 3).map(c => shortName(c, disciplinas)).join(', ')}...`,
    visitados: [...visitados],
    pilha: [...pilha],
    noAtual: null,
    ordemFinal,
  })

  return { steps, ordemFinal }
}

/**
 * Identify bottleneck disciplines
 */
export function identificarGargalos(disciplinas, prerequisitos) {
  const adj = buildAdjacencyList(disciplinas, prerequisitos)
  const dependencias = {}

  disciplinas.forEach(d => { dependencias[d.codigo] = 0 })
  prerequisitos.forEach(({ origem }) => {
    dependencias[origem] = (dependencias[origem] || 0) + 1
  })

  const total = {}
  function contarTotal(codigo, visitados = new Set()) {
    if (total[codigo] !== undefined) return total[codigo]
    if (visitados.has(codigo)) return 0
    visitados.add(codigo)
    const diretos = (adj[codigo] || []).reduce((acc, viz) => {
      return acc + 1 + contarTotal(viz, new Set(visitados))
    }, 0)
    total[codigo] = diretos
    return diretos
  }

  disciplinas.forEach(d => contarTotal(d.codigo))

  return disciplinas
    .map(d => ({
      ...d,
      dependenciasDiretas: dependencias[d.codigo] || 0,
      impactoTotal: total[d.codigo] || 0,
      nivel: getNivelGargalo(dependencias[d.codigo] || 0),
    }))
    .filter(d => d.dependenciasDiretas > 0)
    .sort((a, b) => b.impactoTotal - a.impactoTotal)
}

function getNivelGargalo(deps) {
  if (deps >= 5) return 'critico'
  if (deps >= 3) return 'alto'
  if (deps >= 2) return 'medio'
  return 'baixo'
}

/**
 * Get discipline status relative to student progress
 */
export function getDisciplinaStatus(codigo, concluidas, prerequisitos) {
  if (concluidas.includes(codigo)) return 'concluida'
  const prereqs = prerequisitos.filter(p => p.destino === codigo).map(p => p.origem)
  if (prereqs.length === 0) return 'disponivel'
  const todosOk = prereqs.every(p => concluidas.includes(p))
  return todosOk ? 'disponivel' : 'bloqueada'
}

/**
 * Generate React Flow nodes and edges
 */
export function generateFlowData(disciplinas, prerequisitos, concluidas = [], options = {}) {
  const { showStatus = true, algorithmStep = null } = options

  const porPeriodo = {}
  disciplinas.forEach(d => {
    if (!porPeriodo[d.periodo]) porPeriodo[d.periodo] = []
    porPeriodo[d.periodo].push(d)
  })

  const PERIOD_WIDTH = 220
  const NODE_HEIGHT = 100
  const PERIOD_GAP = 60
  const NODE_GAP = 20

  const nodes = []
  Object.entries(porPeriodo).forEach(([periodo, discs]) => {
    const x = (parseInt(periodo) - 1) * (PERIOD_WIDTH + PERIOD_GAP) + 40
    discs.forEach((d, i) => {
      const y = i * (NODE_HEIGHT + NODE_GAP) + 40
      const status = showStatus ? getDisciplinaStatus(d.codigo, concluidas, prerequisitos) : 'default'

      let nodeClass = 'default'
      if (algorithmStep) {
        if (algorithmStep.noAtual === d.codigo) nodeClass = 'active'
        else if (algorithmStep.visitados?.includes(d.codigo)) nodeClass = 'visited'
        else if (algorithmStep.fila?.includes(d.codigo)) nodeClass = 'queued'
        else if (algorithmStep.ordemTopologica?.includes(d.codigo)) nodeClass = 'ordered'
      }

      nodes.push({
        id: d.codigo,
        type: 'curricular',
        position: { x, y },
        data: {
          ...d,
          status,
          nodeClass,
          grau: algorithmStep?.graus?.[d.codigo] ?? null,
        },
      })
    })
  })

  const edges = prerequisitos.map(({ origem, destino }) => ({
    id: `${origem}-${destino}`,
    source: origem,
    target: destino,
    type: 'smoothstep',
    animated: algorithmStep?.noAtual === origem,
    style: {
      stroke: algorithmStep?.noAtual === origem ? '#00E5FF' : '#1E2640',
      strokeWidth: algorithmStep?.noAtual === origem ? 2 : 1.5,
    },
    markerEnd: {
      type: 'arrowclosed',
      color: algorithmStep?.noAtual === origem ? '#00E5FF' : '#2a3550',
    },
  }))

  return { nodes, edges }
}

function shortName(codigo, disciplinas) {
  const d = disciplinas.find(x => x.codigo === codigo)
  if (!d) return codigo
  const words = d.nome.split(' ')
  return words.slice(0, 3).join(' ')
}

/**
 * Calculate curriculum statistics
 */
export function calcularEstatisticas(disciplinas, prerequisitos, concluidas) {
  const total = disciplinas.length
  const concluidasCount = concluidas.length
  const disponiveisCount = disciplinas.filter(d =>
    getDisciplinaStatus(d.codigo, concluidas, prerequisitos) === 'disponivel'
  ).length
  const bloqueadasCount = total - concluidasCount - disponiveisCount
  const cargaTotal = disciplinas.reduce((acc, d) => acc + (d.cargaHoraria || 0), 0)
  const cargaCursada = disciplinas
    .filter(d => concluidas.includes(d.codigo))
    .reduce((acc, d) => acc + (d.cargaHoraria || 0), 0)

  const periodos = [...new Set(disciplinas.map(d => d.periodo))].length
  const gargalos = identificarGargalos(disciplinas, prerequisitos)

  return {
    total,
    concluidas: concluidasCount,
    disponiveis: disponiveisCount,
    bloqueadas: bloqueadasCount,
    cargaTotal,
    cargaCursada,
    progresso: total > 0 ? Math.round((concluidasCount / total) * 100) : 0,
    periodos,
    gargaloCritico: gargalos[0] || null,
  }
}

/**
 * Detect cycles using DFS
 */
export function detectarCiclos(disciplinas, prerequisitos) {
  const adj = buildAdjacencyList(disciplinas, prerequisitos)
  const WHITE = 0, GRAY = 1, BLACK = 2
  const color = {}
  disciplinas.forEach(d => { color[d.codigo] = WHITE })
  const ciclos = []

  function dfs(v, path) {
    color[v] = GRAY
    path.push(v)
    for (const u of (adj[v] || [])) {
      if (color[u] === GRAY) {
        const cicloStart = path.indexOf(u)
        ciclos.push(path.slice(cicloStart))
      } else if (color[u] === WHITE) {
        dfs(u, path)
      }
    }
    path.pop()
    color[v] = BLACK
  }

  disciplinas.forEach(d => {
    if (color[d.codigo] === WHITE) dfs(d.codigo, [])
  })

  return ciclos
}

// Tipo labels / colors used across pages
export const TIPO_LABELS = {
  NUCLEO: 'Núcleo',
  HUMANIDADES: 'Humanidades',
  OPTATIVA: 'Optativa',
  EXTENSIONISTA: 'Extensionista',
  // legacy single-char keys from mocks
  N: 'Núcleo',
  H: 'Humanidades',
  O: 'Optativa',
  E: 'Extensionista',
}

export const TIPO_COLORS = {
  NUCLEO: '#00E5FF',
  HUMANIDADES: '#00BFA5',
  OPTATIVA: '#6366F1',
  EXTENSIONISTA: '#F97316',
  N: '#00E5FF',
  H: '#00BFA5',
  O: '#6366F1',
  E: '#F97316',
}