import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StatusBox from '../../components/common/StatusBox';
import '../../styles/pages/TrustDetails.css';

function TrustDonationDetails() {
  const navigate = useNavigate();

  // 1. Component State
  const [pendingDonations, setPendingDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  // 2. Fetch Logic (Reference from scripts/trust_details.js)
  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const trustId = localStorage.getItem('userId');

        const response = await fetch(`https://bridge-of-hope-backend-r53q.vercel.app/api/trust/donations_details?trust_id=${trustId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.ok) {
          const list = await response.json();

          // Script logic: only show status === 'pending'
          const filtered = list.filter(item => (item.status || 'pending').toLowerCase() === 'pending');
          setPendingDonations(filtered);
        }
        setLoading(false);
      } catch (error) {
        console.error("Fetch error:", error);
        setLoading(false);
      }
    };
    fetchDonations();
  }, []);

  return (
    <div className="trust-donations-page">
      <div className="container">

        <div className="compact-header-refined">
          <h2>Incoming Donations</h2>
          <p>Review donation requests waiting for your response</p>
        </div>

        {loading ? (
          <p style={{ textAlign: 'center', padding: '50px' }}>Fetching new requests...</p>
        ) : pendingDonations.length === 0 ? (
          <div className="empty-state-card" style={{ textAlign: 'center', padding: '80px', background: 'white', borderRadius: '12px', border: '1px solid #eaecf0' }}>
            <p style={{ color: '#64748b', fontSize: '18px', fontWeight: '500' }}>No new incoming requests.</p>
          </div>
        ) : (
          <div className="donation-cards-list">
            {pendingDonations.map((item, index) => (
              <div key={index} className="donation-info-card">
                <div className="card-top">
                  <h4>Food: {item.food_name}</h4>
                </div>

                <div className="card-body">
                  <div className="info-row">
                    <span className="label">Quantity:</span>
                    <span className="value">{item.approx_quantity}</span>
                  </div>
                  <div className="info-row">
                    <span className="label">Type:</span>
                    <span className="value">
                      <StatusBox status={item.category || 'Veg'} />
                    </span>
                  </div>
                  <div className="info-row">
                    <span className="label">Donor:</span>
                    <span className="value">{item.name || "Anonymous"}</span>
                  </div>
                  <div className="info-row">
                    <span className="label">City:</span>
                    <span className="value">{item.city}</span>
                  </div>

                  <div className="card-actions-right">
                    <button
                      className="view-decide-btn"
                      onClick={() => navigate(`/trust/decision/${item.id}`)}
                    >
                      View & Decide
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default TrustDonationDetails;
