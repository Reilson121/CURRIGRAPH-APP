import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useGraph } from '../contexts/GraphContext'
import { buildAdjacencyList } from '../utils/graphUtils'

function buildDFSTree(disciplinas, prerequisitos) {
  const adj = buildAdjacencyList(disciplinas, prerequisitos)
  const visited = new Set()
  const tree = []

  function dfs(codigo, depth, parent) {
    if (visited.has(codigo)) return
    visited.add(codigo)
    const d = disciplinas.find(x => x.codigo === codigo)
    if (!d) return
    const node = { ...d, depth, parent, children: [] }
    const vizinhos = adj[codigo] || []
    vizinhos.forEach(v => {
      if (!visited.has(v)) {
        dfs(v, depth + 1, codigo)
      }
    })
    return node
  }

  disciplinas.forEach(d => {
    if (!visited.has(d.codigo)) {
      const root = dfs(d.codigo, 0, null)
      if (root) tree.push(root)
    }
  })

  // Rebuild as flat list with depth info
  const flat = []
  const visitedFlat = new Set()

  function traverse(codigo, depth) {
    if (visitedFlat.has(codigo)) return
    visitedFlat.add(codigo)
    const d = disciplinas.find(x => x.codigo === codigo)
    if (!d) return
    flat.push({ ...d, depth })
    const vizinhos = adj[codigo] || []
    vizinhos.forEach(v => {
      if (!visitedFlat.has(v)) traverse(v, depth + 1)
    })
  }

  disciplinas.forEach(d => {
    if (!visitedFlat.has(d.codigo)) traverse(d.codigo, 0)
  })

  return flat
}

export default function HierarquiaPage() {
  const { disciplinas, prerequisitos } = useGraph()
  const tree = useMemo(() => buildDFSTree(disciplinas, prerequisitos), [disciplinas, prerequisitos])
  const maxDepth = Math.max(...tree.map(n => n.depth))

  return (
    <div className="p-6 space-y-4 animate-fade-in">
      <div className="card p-5 flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-lg text-white mb-1">Hierarquia DFS</h2>
          <p className="text-sm text-white/40">Árvore de busca em profundidade do grafo curricular</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-center">
            <div className="font-display font-bold text-xl text-brand-cyan">{maxDepth + 1}</div>
            <div className="text-xs text-white/40">Profundidade máx.</div>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div className="text-center">
            <div className="font-display font-bold text-xl text-brand-teal">{tree.length}</div>
            <div className="text-xs text-white/40">Nós na árvore</div>
          </div>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="px-5 py-3 border-b border-white/5 grid text-xs font-semibold text-white/40 uppercase tracking-wider"
          style={{ gridTemplateColumns: '40px 1fr 100px 80px 80px' }}>
          <span>#</span>
          <span>Disciplina</span>
          <span>Código</span>
          <span>Período</span>
          <span>Profund.</span>
        </div>

        <div className="max-h-[calc(100vh-300px)] overflow-y-auto divide-y divide-white/5">
          {tree.map((node, i) => (
            <motion.div
              key={`${node.codigo}-${i}`}
              className="grid items-center px-5 py-3 hover:bg-white/3 transition-colors"
              style={{ gridTemplateColumns: '40px 1fr 100px 80px 80px' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.01 }}
            >
              <span className="text-xs text-white/30 font-mono">{i + 1}</span>
              <div className="flex items-center" style={{ paddingLeft: node.depth * 20 }}>
                {node.depth > 0 && (
                  <div className="flex items-center mr-2">
                    {Array.from({ length: node.depth }).map((_, d) => (
                      <div key={d} className="w-4 h-px bg-white/10 mr-0" />
                    ))}
                    <span className="text-white/20 text-xs mr-2">└</span>
                  </div>
                )}
                <span className="text-sm text-white font-medium truncate">{node.nome}</span>
              </div>
              <span className="font-mono text-xs text-brand-cyan">{node.codigo}</span>
              <span className="text-sm text-white/60">{node.periodo}º</span>
              <div className="flex items-center gap-2">
                <div className="h-1.5 rounded-full bg-brand-cyan/20 flex-1">
                  <div
                    className="h-full rounded-full bg-brand-cyan"
                    style={{ width: `${((node.depth) / Math.max(maxDepth, 1)) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-white/40 font-mono w-3">{node.depth}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}