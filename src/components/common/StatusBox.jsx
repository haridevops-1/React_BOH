import '../../styles/components/StatusBadge.css';

function StatusBox({ status }) {
  const getStatusClass = (status) => {
    if (!status) return 'badge-default';
    switch (status.toLowerCase()) {
      case 'pending': return 'badge-pending';
      case 'accepted': return 'badge-accepted';
      case 'rejected': return 'badge-rejected';
      case 'completed': return 'badge-completed';
      case 'veg': return 'badge-veg';
      case 'non-veg': return 'badge-nonveg';
      default: return 'badge-default';
    }
  };

  return (
    <span className={`badge ${getStatusClass(status)}`}>
      {status || 'Unknown'}
    </span>
  );
};

export default StatusBox;
