import { NavLink } from 'react-router-dom';
import '../../styles/components/StatisticsCard.css';

function StatsCard({ type, title, value, link, label }) {
  return (
    <div className={`stat-card ${type}`}>
      <div className="card-content">
        <div className="stat-info">
          <h3>{title}</h3>
          <p className="stat-value">{value}</p>
        </div>
        {link && (
          <NavLink to={link} className="view-link">
            {label || `View ${type.charAt(0).toUpperCase() + type.slice(1)}`}
          </NavLink>
        )}
      </div>
    </div>
  );
};

export default StatsCard;
