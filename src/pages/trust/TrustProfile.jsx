import { useState, useEffect } from 'react';
import '../../styles/pages/TrustProfile.css';

function TrustProfile() {
  const [trustInfo, setTrustInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  
  const [tempName, setTempName] = useState("");
  const [tempEmail, setTempEmail] = useState("");
  const [tempPhone, setTempPhone] = useState("");
  const [tempAddress, setTempAddress] = useState("");
  
  const [previewPhoto, setPreviewPhoto] = useState(null);
  const trustId = localStorage.getItem('userId');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const response = await fetch(`https://bridge-of-hope-backend-r53q.vercel.app/api/trust/profile?trust_id=${trustId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        const profile = data.profile || data || {};
        
        const finalProfile = {
          trust_name: profile.trust_name || localStorage.getItem('userName') || "Trust Name",
          email: profile.email || "trust@example.com",
          mobile_number: profile.mobile_number || "0000000000",
          city: profile.city || "Chennai",
          trust_address: profile.trust_address || "Trust Address",
          license_number: profile.license_number || "LIC-999",
          trust_photo: localStorage.getItem(`trustPhoto_${trustId}`) || ""
        };

        const savedEdits = localStorage.getItem(`trustInfo_${trustId}`);
        if (savedEdits) {
          const parsed = JSON.parse(savedEdits);
          Object.assign(finalProfile, parsed);
        }

        setTrustInfo(finalProfile);
        setTempName(finalProfile.trust_name);
        setTempEmail(finalProfile.email);
        setTempPhone(finalProfile.mobile_number);
        setTempAddress(finalProfile.trust_address);
        setLoading(false);
      } catch (error) {
        console.error("Error loading profile:", error);
        setLoading(false);
      }
    };
    fetchProfile();
  }, [trustId]);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setPreviewPhoto(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const saveNewPhoto = () => {
    localStorage.setItem(`trustPhoto_${trustId}`, previewPhoto);
    setTrustInfo({ ...trustInfo, trust_photo: previewPhoto });
    setPreviewPhoto(null);
    alert("Photo updated successfully!");
  };

  const saveAllDetails = () => {
    const updatedData = { ...trustInfo, trust_name: tempName, email: tempEmail, mobile_number: tempPhone, trust_address: tempAddress };
    localStorage.setItem(`trustInfo_${trustId}`, JSON.stringify(updatedData));
    setTrustInfo(updatedData);
    setIsEditing(false);
    alert("Profile details updated!");
  };

  if (loading) return <div style={{ padding: '50px', textAlign: 'center' }}>Loading Profile...</div>;

  return (
    <div className="trust-profile-page">
      <div className="container">
        <div className="page-title">
          <h2>Trust Profile</h2>
          <p>Manage your trust details and office information</p>
        </div>

        <div className="profile-card">
          <div className="profile-cover"></div>
          
          <div className="profile-content">
            <div className="avatar" onClick={() => document.getElementById('fileInput').click()} style={{ cursor: 'pointer' }}>
              <img src={previewPhoto || trustInfo.trust_photo || "https://via.placeholder.com/150?text=Logo"} alt="Avatar" />
            </div>
            <input type="file" id="fileInput" hidden accept="image/*" onChange={handleFileSelect} />
            
            {previewPhoto && (
              <button className="btn" style={{ marginBottom: '20px' }} onClick={saveNewPhoto}>Save New Logo</button>
            )}

            <div className="profile-name">
              <h3>{trustInfo.trust_name}</h3>
              <span>{trustInfo.city} • Verified Trust</span>
            </div>

            <div className="profile-grid">
              <div className="profile-item">
                <label>Trust Name</label>
                {isEditing ? <input value={tempName} onChange={e => setTempName(e.target.value)} /> : <p className="info-value">{trustInfo.trust_name}</p>}
              </div>

              <div className="profile-item">
                <label>Email ID</label>
                {isEditing ? <input value={tempEmail} onChange={e => setTempEmail(e.target.value)} /> : <p className="info-value">{trustInfo.email}</p>}
              </div>

              <div className="profile-item">
                <label>Contact Number</label>
                {isEditing ? <input value={tempPhone} onChange={e => setTempPhone(e.target.value)} /> : <p className="info-value">{trustInfo.mobile_number}</p>}
              </div>

              <div className="profile-item">
                <label>License Number</label>
                <p className="info-value">{trustInfo.license_number}</p>
              </div>

              <div className="profile-item" style={{ gridColumn: 'span 1' }}>
                <label>Office Address</label>
                {isEditing ? <textarea value={tempAddress} onChange={e => setTempAddress(e.target.value)} /> : <p className="info-value">{trustInfo.trust_address}</p>}
              </div>
            </div>

            <div className="actions">
              {isEditing ? (
                <>
                  <button className="btn" onClick={saveAllDetails}>Save All Changes</button>
                  <button className="btn" style={{ background: '#64748b' }} onClick={() => setIsEditing(false)}>Cancel</button>
                </>
              ) : (
                <button className="btn" onClick={() => setIsEditing(true)}>Edit Profile Details</button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrustProfile;
