import "./ProgressCard.css";

export default function ProgressCard() {
  return (
    <div className="progress-card">

      <div className="progress-header">

        <h3>
          Progresso Acadêmico
        </h3>

        <span>72%</span>

      </div>

      <div className="progress-bar">

        <div className="progress-fill"></div>

      </div>

      <div className="progress-info">

        <span>36 disciplinas concluídas</span>

        <span>12 restantes</span>

      </div>

    </div>
  );
}