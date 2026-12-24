import "./style.css";

export default function DashboardCard({ card }) {
  return (
    <article className="card-container">
      <div className="card-content">
        <p className="card-label">{card.title}</p>
        <p className="card-stat">{card.value}</p>

        {card.trend && (
          <p className="card-note">
            <strong>{card.trend.percentage}</strong> {card.trend.label}
          </p>
        )}

        {card.subtext && <p className="card-note">{card.subtext}</p>}
      </div>

      <div className={`card-icon theme-${card.colorTheme}`} aria-hidden="true">
        {card.icon}
      </div>
    </article>
  );
}
