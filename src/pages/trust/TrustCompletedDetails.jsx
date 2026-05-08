import { useState, useEffect } from 'react';
import Table from '../../components/common/Table';
import StatusBox from '../../components/common/StatusBox';
import '../../styles/pages/TrustDetails.css';

function TrustCompletedDetails() {
  const [completedList, setCompletedList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompleted = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const trustId = localStorage.getItem('userId');
        
        const response = await fetch(`https://bridge-of-hope-backend-r53q.vercel.app/api/trust/donations_details?trust_id=${trustId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        
        const data = await response.json();
        const list = Array.isArray(data) ? data : (data.donations || []);
        const filtered = list.filter(item => (item.status || '').toLowerCase() === 'completed');
        
        setCompletedList(filtered);
        setLoading(false);
      } catch (error) {
        console.error("Error:", error);
        setLoading(false);
      }
    };
    fetchCompleted();
  }, []);

  return (
    <div className="trust-details-page">
      <div className="container" style={{ maxWidth: '1100px' }}>
        <div className="compact-header-refined">
          <h2>Completed Donation History</h2>
          <p>Review the history of food donations successfully shared</p>
        </div>
        
        {loading ? (
          <p style={{ textAlign: 'center', padding: '50px' }}>Loading history...</p>
        ) : completedList.length === 0 ? (
           <div className="empty-state">No completed donations found yet.</div>
        ) : (
          <Table 
            headers={["ID", "DONOR", "FOOD ITEM", "QUANTITY", "CITY", "STATUS"]}
            data={completedList} 
            renderRow={(row, index) => (
              <tr key={index}>
                <td>{row.id}</td>
                <td>{row.donor_name || row.donorName || row.donor || row.name || "Donor"}</td>
                <td>{row.food_item || row.food_name || row.foodName || row.food || "Food Item"}</td>
                <td>{row.quantity || row.qty || row.approx_quantity || "1"}</td>
                <td>{row.city || "Chennai"}</td>
                <td><StatusBox status="completed" /></td>
              </tr>
            )}
          />
        )}
      </div>
    </div>
  );
}

export default TrustCompletedDetails;
