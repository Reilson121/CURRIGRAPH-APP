import "./MetricCard.css";

export default function MetricCard({
  title,
  value,
  description,
}) {
  return (
    <div className="metric-card">

      <div className="metric-header">

        <span className="metric-title">
          {title}
        </span>

      </div>

      <h2 className="metric-value">
        {value}
      </h2>

      <p className="metric-description">
        {description}
      </p>

    </div>
  );
}