import DashboardCard from "../DashboardCard";
import "./style.css";

export default function StatCards({ cards }) {
  return (
    <div className="stat-cards">
      <div className={`cards-grid cards-grid--${cards.length}`}>
        {cards.map((card) => (
          <DashboardCard key={card.title} card={card} />
        ))}
      </div>
    </div>
  );
}
