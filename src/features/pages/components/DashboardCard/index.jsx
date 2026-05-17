import "./style.css";

export default function DashboardCard({ card }) {
  const themeClass = `theme-${card.colorTheme}`;

  return (
    <div className="card-container">
      <div className="card-content">
        <span className="card-label">{card.title}</span>
        <h2 className="card-stat">{card.value}</h2>

        {card.trend && (
          <p className="card-trend">
            <span className={`trend-pct ${card.trend.type}`}>
              {card.trend.percentage}
            </span>
            <span className="trend-label"> {card.trend.label}</span>
          </p>
        )}

        {card.subtext && <p className="card-subtext">{card.subtext}</p>}
      </div>

      <div
        className={
          `card-icon 
        `
          // visual-side ${themeClass}
        }
      >
        {card.icon}
      </div>
    </div>
  );
}
