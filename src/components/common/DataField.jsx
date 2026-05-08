import '../../styles/components/InfoField.css';

function DataField({ label, value, highlight }) {
  return (
    <div className="data-field">
      <label>{label}</label>
      <p style={highlight ? { color: '#6366f1', fontWeight: 700 } : {}}>{value}</p>
    </div>
  );
};

export default DataField;
