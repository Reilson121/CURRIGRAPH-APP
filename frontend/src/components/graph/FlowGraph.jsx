import ReactFlow, {
  Background,
  Controls,
  MiniMap,
} from "reactflow";

import "reactflow/dist/style.css";

import "./FlowGraph.css";

const nodes = [
  {
    id: "1",
    position: { x: 100, y: 100 },
    data: { label: "Cálculo I" },
    type: "default",
  },

  {
    id: "2",
    position: { x: 400, y: 100 },
    data: { label: "Álgebra Linear" },
    type: "default",
  },

  {
    id: "3",
    position: { x: 700, y: 100 },
    data: { label: "Estrutura de Dados" },
    type: "default",
  },
];

const edges = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    animated: true,
  },

  {
    id: "e2-3",
    source: "2",
    target: "3",
    animated: true,
  },
];

export default function FlowGraph() {
  return (
    <div className="flow-container">

      <div className="flow-header">

        <div>
          <h2>Grafo Curricular</h2>

          <p>
            Visualização dinâmica dos pré-requisitos
          </p>
        </div>

      </div>

      <div className="flow-wrapper">

        <ReactFlow
          nodes={nodes}
          edges={edges}
          fitView
        >

          <Background />

          <Controls />

          <MiniMap />

        </ReactFlow>

      </div>

    </div>
  );
}