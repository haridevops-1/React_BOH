import { useState, useEffect } from 'react';
import Table from '../../components/common/Table';
import StatusBox from '../../components/common/StatusBox';
import '../../styles/pages/TrustDetails.css';

function TrustRejectedDetails() {
  const [rejectedList, setRejectedList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRejected = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const trustId = localStorage.getItem('userId');
        
        const response = await fetch(`https://bridge-of-hope-backend-r53q.vercel.app/api/trust/donations_details?trust_id=${trustId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        
        const data = await response.json();
        const list = Array.isArray(data) ? data : (data.donations || []);
        const filtered = list.filter(item => (item.status || '').toLowerCase() === 'rejected');
        
        setRejectedList(filtered);
        setLoading(false);
      } catch (error) {
        console.error("Error:", error);
        setLoading(false);
      }
    };
    fetchRejected();
  }, []);

  return (
    <div className="trust-details-page">
      <div className="container" style={{ maxWidth: '1100px' }}>
        <div className="compact-header-refined">
          <h2>Rejected Requests</h2>
          <p>History of donation requests that were not accepted</p>
        </div>
        
        {loading ? (
          <p style={{ textAlign: 'center', padding: '50px' }}>Loading rejected requests...</p>
        ) : rejectedList.length === 0 ? (
           <div className="empty-state">No rejected requests found.</div>
        ) : (
          <Table 
            headers={["ID", "DONOR", "FOOD ITEM", "QUANTITY", "CITY", "STATUS"]}
            data={rejectedList} 
            renderRow={(row, index) => (
              <tr key={index}>
                <td>{row.id}</td>
                <td>{row.donor_name || row.donorName || row.donor || row.name || "Donor"}</td>
                <td>{row.food_item || row.food_name || row.foodName || row.food || "Food Item"}</td>
                <td>{row.quantity || row.qty || row.approx_quantity || "1"}</td>
                <td>{row.city || "Chennai"}</td>
                <td><StatusBox status="rejected" /></td>
              </tr>
            )}
          />
        )}
      </div>
    </div>
  );
}

export default TrustRejectedDetails;
