import "./GraphNode.css";

export default function GraphNode({ data }) {
  return (
    <div className="graph-node">

      <h4>{data.label}</h4>

      <span>
        Disciplina
      </span>

    </div>
  );
}