import { useState, useEffect } from 'react';
import DataField from '../../components/common/DataField';
import '../../styles/pages/DonorProfile.css';

function DonorProfile() {
  const [donorInfo, setDonorInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const donorId = localStorage.getItem('userId') || '1';
        const token = localStorage.getItem('authToken');
        const response = await fetch(`https://bridge-of-hope-backend-r53q.vercel.app/api/donor/profile/${donorId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        const data = await response.json();
        
        if (response.ok) {
          setDonorInfo(data.user || {
            name: "Hariharan Ravi",
            email: "hari@example.com",
            username: "hariharan_r",
            mobile: "+91 93609 23188",
            city: "Chennai",
            address: "No 12, Park Street, Chennai",
            donationsCount: 38,
            impactScore: "Silver Donor"
          });
        }
      } catch (error) {
        console.error("Error fetching donor profile", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <div style={{ padding: "50px", textAlign: "center" }}>Loading Profile...</div>;
  if (!donorInfo) return <div style={{ padding: "50px", textAlign: "center" }}>Profile not found.</div>;

  return (
    <div className="donor-profile-page">
      <div className="container">
        <div className="page-title">
          <h2>My Profile</h2>
          <p>View and manage your personal information</p>
        </div>

        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {donorInfo.name?.charAt(0) || 'U'}
            </div>
            <div className="profile-main-info">
              <h3>{donorInfo.name}</h3>
              <p>{donorInfo.impactScore || 'Donor'}</p>
            </div>
          </div>

          <div className="info-grid">
            <DataField label="Full Name" value={donorInfo.name} />
            <DataField label="Username" value={donorInfo.username} />
            <DataField label="Email Address" value={donorInfo.email} />
            <DataField label="Mobile Number" value={donorInfo.mobile} />
            <DataField label="City" value={donorInfo.city} />
            <DataField label="Address" value={donorInfo.address} />
            <DataField label="Total Donations" value={donorInfo.donationsCount} />
          </div>

          <div className="profile-actions">
            <button className="edit-btn">Edit Profile</button>
            <button className="change-pass-btn">Change Password</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonorProfile;
