import { NavLink } from 'react-router-dom';
import '../../styles/components/QuickLinkCard.css';

function LinkCard({ title, description, link, btnText }) {
  return (
    <div className="action-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <NavLink to={link || "#"} className="action-btn">
        {btnText}
      </NavLink>
    </div>
  );
};

export default LinkCard;
