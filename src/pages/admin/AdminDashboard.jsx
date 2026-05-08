import { useState, useEffect } from "react";
import StatusBox from "../../components/common/StatusBox";
import Table from "../../components/common/Table";
import "../../styles/pages/AdminDashboard.css";

function AdminDashboard() {
  const [stats, setStats] = useState([]);
  const [pendingTrusts, setPendingTrusts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Headers for the table
  const headers = ["Trust Name", "License Number", "Location", "Status", "Actions"];

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");

      // 1. Fetch Stats
      const statsRes = await fetch("https://bridge-of-hope-backend-r53q.vercel.app/api/admin/stats", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const statsData = await statsRes.json();

      // 2. Fetch Pending Trusts
      const trustsRes = await fetch("https://bridge-of-hope-backend-r53q.vercel.app/api/admin/pending_trusts", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const trustsData = await trustsRes.json();

      // Simple mapping for stats
      setStats([
        { title: "Pending", value: (statsData.total_pending_trusts || 0).toString(), type: "pending" },
        { title: "Verified", value: (statsData.verified_trusts || 0).toString(), type: "success" },
        { title: "Donors", value: (statsData.total_donors || 0).toString(), type: "total" }
      ]);

      // Set trusts list (handle if it's an object or array)
      const list = Array.isArray(trustsData) ? trustsData : (trustsData.pending_trusts || []);
      setPendingTrusts(list);

    } catch (error) {
      console.error("Error loading admin data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDecision = async (trustId, decision) => {
    try {
      const token = localStorage.getItem("token");
      const action = decision === 'approve' ? 'approve' : 'reject';

      const response = await fetch(
        `https://bridge-of-hope-backend-r53q.vercel.app/api/admin/verify_trust/${trustId}?action=${action}`,
        {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      if (response.ok) {
        alert(`Trust ${action}ed successfully!`);
        // Remove from the list immediately
        setPendingTrusts(pendingTrusts.filter(t => (t.id || t._id || t.trust_id) !== trustId));
      } else {
        alert("Action failed. Please try again.");
      }
    } catch (error) {
      console.error("Error in decision:", error);
    }
  };

  if (loading) return <div style={{ padding: "50px", textAlign: "center" }}>Loading Admin Dashboard...</div>;

  return (
    <div className="admin-dashboard-page">
      <div className="container">
        <div className="admin-greeting-card">
          <div className="card-content">
            <h3>Admin Control Panel 🌟</h3>
            <p>Review and verify Trust registrations below.</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="admin-stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className={`admin-stat-card ${stat.type}`}>
              <h4>{stat.title}</h4>
              <p className="stat-value">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Pending Trusts Table */}
        <section className="verification-section">
          <h3>New Trust Registrations</h3>
          <Table
            headers={headers}
            data={pendingTrusts}
            renderRow={(trust) => {
              const id = trust.id || trust._id || trust.trust_id;
              const name = trust.trust_name || trust.name;
              return (
                <tr key={id}>
                  <td>{name}</td>
                  <td>{trust.license_number || "N/A"}</td>
                  <td>{trust.city || trust.location}</td>
                  <td><StatusBox status="PENDING" /></td>
                  <td>
                    <div className="admin-actions">
                      <button className="approve-btn" onClick={() => handleDecision(id, 'approve')}>Approve</button>
                      <button className="reject-btn" onClick={() => handleDecision(id, 'reject')}>Reject</button>
                    </div>
                  </td>
                </tr>
              );
            }}
          />
          {pendingTrusts.length === 0 && <p style={{ textAlign: 'center', marginTop: '20px' }}>No pending trusts.</p>}
        </section>
      </div>
    </div>
  );
}

export default AdminDashboard;
