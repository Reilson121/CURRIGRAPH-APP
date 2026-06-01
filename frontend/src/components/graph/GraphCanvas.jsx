import { useCallback, useMemo } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import CurricularNode from './CurricularNode'
import { generateFlowData } from '../../utils/graphUtils'

const nodeTypes = { curricular: CurricularNode }

export default function GraphCanvas({
  disciplinas,
  prerequisitos,
  concluidas = [],
  algorithmStep = null,
  showMinimap = true,
  showControls = true,
  showStatus = true,
  fitView = true,
  className = '',
  onNodeClick,
}) {
  const { nodes: initialNodes, edges: initialEdges } = useMemo(() => {
    return generateFlowData(disciplinas, prerequisitos, concluidas, {
      showStatus,
      algorithmStep,
    })
  }, [disciplinas, prerequisitos, concluidas, algorithmStep, showStatus])

  const [nodes, , onNodesChange] = useNodesState(initialNodes)
  const [edges, , onEdgesChange] = useEdgesState(initialEdges)

  // Sync external changes (algorithm steps)
  const currentNodes = useMemo(() => {
    if (!algorithmStep) return nodes
    return generateFlowData(disciplinas, prerequisitos, concluidas, {
      showStatus,
      algorithmStep,
    }).nodes
  }, [algorithmStep, disciplinas, prerequisitos, concluidas, showStatus])

  const currentEdges = useMemo(() => {
    if (!algorithmStep) return edges
    return generateFlowData(disciplinas, prerequisitos, concluidas, {
      showStatus,
      algorithmStep,
    }).edges
  }, [algorithmStep, disciplinas, prerequisitos, concluidas, showStatus])

  const handleNodeClick = useCallback((_, node) => {
    onNodeClick?.(node)
  }, [onNodeClick])

  return (
    <div className={`w-full h-full ${className}`} style={{ background: 'transparent' }}>
      <ReactFlow
        nodes={algorithmStep ? currentNodes : nodes}
        edges={algorithmStep ? currentEdges : edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={handleNodeClick}
        nodeTypes={nodeTypes}
        fitView={fitView}
        fitViewOptions={{ padding: 0.15 }}
        minZoom={0.2}
        maxZoom={2}
        defaultEdgeOptions={{
          type: 'smoothstep',
          style: { stroke: '#1E2640', strokeWidth: 1.5 },
          markerEnd: { type: 'arrowclosed', color: '#2a3550' },
        }}
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1}
          color="#1a2035"
        />
        {showControls && <Controls className="!bg-surface-700 !border-white/10" />}
        {showMinimap && (
          <MiniMap
            nodeColor={(node) => {
              const s = node.data?.status
              if (s === 'concluida') return '#00E5FF'
              if (s === 'disponivel') return '#00BFA5'
              return '#1E2640'
            }}
            maskColor="rgba(10,14,26,0.7)"
          />
        )}
      </ReactFlow>
    </div>
  )
}