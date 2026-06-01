import "./ActivityCard.css";

export default function ActivityCard() {
  return (
    <div className="activity-card">

      <h3>
        Atividades Recentes
      </h3>

      <div className="activity-list">

        <div className="activity-item">
          DFS executado no grafo curricular
        </div>

        <div className="activity-item">
          Nova disciplina adicionada
        </div>

        <div className="activity-item">
          Gargalo identificado em Estrutura de Dados
        </div>

      </div>

    </div>
  );
}