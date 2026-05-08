import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Table from '../../components/common/Table';
import StatusBox from '../../components/common/StatusBox';
import '../../styles/pages/TrustDetails.css';

function TrustAcceptedDetails() {
  const navigate = useNavigate();
  const [activeDonations, setActiveDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActive = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const trustId = localStorage.getItem('userId');
        
        const response = await fetch(`https://bridge-of-hope-backend-r53q.vercel.app/api/trust/donations_details?trust_id=${trustId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        const list = Array.isArray(data) ? data : (data.donations || []);
        
        const activeList = list.filter(item => {
          const s = (item.status || '').toLowerCase();
          return s !== 'pending' && s !== 'completed' && s !== 'rejected';
        });
        
        setActiveDonations(activeList);
        setLoading(false);
      } catch (error) {
        console.error("Error:", error);
        setLoading(false);
      }
    };
    fetchActive();
  }, []);

  return (
    <div className="trust-details-page">
      <div className="container" style={{ maxWidth: '1100px' }}>
        <div className="compact-header-refined">
          <h2>Active Donations (Accepted)</h2>
          <p>Track the progress of donations you have currently accepted</p>
        </div>
        
        {loading ? (
          <p style={{ textAlign: 'center', padding: '50px' }}>Loading active donations...</p>
        ) : activeDonations.length === 0 ? (
          <div className="empty-state">No active donations found.</div>
        ) : (
          <Table 
            headers={["ID", "DONOR", "FOOD ITEM", "QUANTITY", "CITY", "STATUS", "ACTION"]}
            data={activeDonations} 
            renderRow={(row, index) => (
              <tr key={index}>
                <td>{row.id}</td>
                <td>{row.donor_name || row.donorName || row.donor || row.name || "Donor"}</td>
                <td>{row.food_item || row.food_name || row.foodName || row.food || "Food Item"}</td>
                <td>{row.quantity || row.qty || row.approx_quantity || "1"}</td>
                <td>{row.city || "Chennai"}</td>
                <td><StatusBox status={row.status} /></td>
                <td>
                  <button 
                    className="table-action-btn" 
                    onClick={() => navigate(`/trust/update/${row.id}`)}
                  >
                    Update Status
                  </button>
                </td>
              </tr>
            )}
          />
        )}
      </div>
    </div>
  );
}

export default TrustAcceptedDetails;
