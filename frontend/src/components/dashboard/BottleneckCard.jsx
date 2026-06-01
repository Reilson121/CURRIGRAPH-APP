import "./BottleneckCard.css";

export default function BottleneckCard() {
  return (
    <div className="bottleneck-card">

      <h3>
        Principais Gargalos
      </h3>

      <div className="bottleneck-list">

        <div className="bottleneck-item">

          <strong>
            Estrutura de Dados
          </strong>

          <span>
            12 dependências
          </span>

        </div>

        <div className="bottleneck-item">

          <strong>
            Banco de Dados
          </strong>

          <span>
            9 dependências
          </span>

        </div>

        <div className="bottleneck-item">

          <strong>
            Programação II
          </strong>

          <span>
            7 dependências
          </span>

        </div>

      </div>

    </div>
  );
}