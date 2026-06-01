import "./Header.css";
import { useGraph } from "../../contexts/GraphContext";
import { useAuth } from "../../contexts/AuthContext";

export default function Header() {
  const { usingFallback } = useGraph();
  const { user } = useAuth();

  const nome = user?.nome || "Usuário";
  const inicial = nome.charAt(0).toUpperCase();

  return (
    <header className="header">
      <div>
        <h2>Plataforma Acadêmica</h2>
        <p>Visualização Inteligente de Grafos Curriculares</p>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        {usingFallback && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "4px 10px",
              borderRadius: "6px",
              background: "rgba(251,191,36,0.08)",
              border: "1px solid rgba(251,191,36,0.25)",
              fontSize: "11px",
              color: "#fbbf24",
              fontWeight: 500,
            }}
            title="Backend offline — dados locais carregados"
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#fbbf24", display: "inline-block" }} />
            Modo offline
          </div>
        )}

        <div className="header-profile">
          <div className="profile-avatar">{inicial}</div>
          <div>
            <strong>{nome.split(" ")[0]}</strong>
            <p>{user?.email || "Estudante"}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
