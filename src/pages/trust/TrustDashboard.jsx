import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StatsCard from '../../components/dashboard/StatsCard';
import GreetingBanner from '../../components/dashboard/GreetingBanner';
import StatusBox from '../../components/common/StatusBox';
import Table from '../../components/common/Table';
import '../../styles/pages/TrustDashboard.css';

function TrustDashboard() {
  const navigate = useNavigate();

  // 1. Component State
  const [stats, setStats] = useState([]);
  const [recentRequests, setRecentRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const trustName = localStorage.getItem('userName') || 'Trust Partner';

  // 2. Fetch Data Logic (Reference from scripts/trust_dashboard.js)
  const fetchData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('authToken');
      const trustId = localStorage.getItem('userId');

      // Fetch all donations for this trust
      const response = await fetch(`https://bridge-of-hope-backend-r53q.vercel.app/api/trust/donations_details?trust_id=${trustId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        const list = await response.json();

        // --- CALCULATE STATS (EXACTLY LIKE THE SCRIPT) ---
        let pending = 0;
        let accepted = 0;
        let rejected = 0;
        let completed = 0;

        list.forEach(item => {
          const status = (item.status || 'pending').toLowerCase();
          if (status === 'pending') {
            pending++;
          } else if (status === 'accepted' || status === 'reached' || status === 'picked') {
            accepted++;
          } else if (status === 'rejected') {
            rejected++;
          } else if (status === 'completed') {
            completed++;
          }
        });

        setStats([
          { title: "INCOMING REQUESTS", value: pending.toString(), type: "pending", link: "/trust/donations", label: "View Incoming" },
          { title: "ACCEPTED DONATIONS", value: accepted.toString(), type: "success", link: "/trust/accepted", label: "View Accepted" },
          { title: "REJECTED DONATIONS", value: rejected.toString(), type: "rejected", link: "/trust/rejected", label: "View Rejected" },
          { title: "COMPLETED", value: completed.toString(), type: "total", link: "/trust/completed", label: "View Completed" }
        ]);

        // --- FILTER FOR ACTIVE TABLE (EXACTLY LIKE THE SCRIPT) ---
        // Script logic: status !== 'completed' && status !== 'rejected'
        const activeRequests = list.filter(item => {
          const s = (item.status || 'pending').toLowerCase();
          return s !== 'completed' && s !== 'rejected';
        });

        setRecentRequests(activeRequests);
      }
    } catch (error) {
      console.error("Dashboard error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // Optional: Refresh every 30 seconds to simulate script's setInterval
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="trust-dashboard-page">
      <div className="container">

        <div className="welcome-header-centered">
          <h2>Welcome, {trustName}</h2>
          <p>Manage food donation requests and help those in need.</p>
        </div>

        <GreetingBanner
          title="Welcome to BridgeOfHope!"
          subtitle="To get started with your mission:"
          steps={[
            "Complete your profile",
            "Review incoming requests",
            "Start accepting food donations"
          ]}
        />

        {/* Stats Grid */}
        <div className="stats-grid-four">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        {/* Recent Requests Section */}
        <div className="dashboard-section-refined">
          <div className="section-header">
            <h3>Active Requests</h3>
            <button className="refresh-btn-small" onClick={fetchData}>
              🔄 Refresh
            </button>
          </div>

          {loading ? (
            <p style={{ textAlign: 'center', padding: '20px' }}>Loading active requests...</p>
          ) : recentRequests.length === 0 ? (
            <p style={{ textAlign: 'center', padding: '40px' }}>No active donation requests found.</p>
          ) : (
            <Table
              headers={["DONOR NAME", "FOOD TYPE", "VEG/NON-VEG", "QTY", "LOCATION", "STATUS", "ACTION"]}
              data={recentRequests}
              renderRow={(row, index) => (
                <tr key={index} style={{ cursor: 'pointer' }} onClick={() => {
                  const s = (row.status || 'pending').toLowerCase();
                  if (s === 'pending') navigate(`/trust/decision/${row.id}`);
                  else navigate(`/trust/update/${row.id}`);
                }}>
                  <td>
                    {row.name || "Anonymous"}
                    {(row.status || 'pending').toLowerCase() === 'pending' && <span className="new-badge" style={{ marginLeft: '8px', color: '#ff6b6b', fontWeight: 'bold', fontSize: '0.8rem' }}>NEW</span>}
                  </td>
                  <td>{row.food_name || "Food Item"}</td>
                  <td><StatusBox status={row.category || 'Veg'} /></td>
                  <td>{row.approx_quantity || "1"}</td>
                  <td>{row.city || "Chennai"}</td>
                  <td><span className={`status-text ${(row.status || 'pending').toLowerCase()}`}>{row.status || 'pending'}</span></td>
                  <td>
                    <button className="table-action-btn">
                      {(row.status || 'pending').toLowerCase() === 'pending' ? 'Review' : 'View'}
                    </button>
                  </td>
                </tr>
              )}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default TrustDashboard;
