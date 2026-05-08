import '../../styles/components/PageTitle.css';

function PageHeader({ title, subtitle, centered }) {
  return (
    <div className={`page-header ${centered ? 'centered' : ''}`}>
      <h3>{title}</h3>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
};

export default PageHeader;
