import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/pages/TrustLists.css';

function TrustLists() {
    const navigate = useNavigate();
    const [trusts, setTrusts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTrusts = async () => {
            try {
                const token = localStorage.getItem('authToken');
                const response = await fetch("https://bridge-of-hope-backend-r53q.vercel.app/api/donor/all_trusts", {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                });
                const data = await response.json();
                setTrusts(data || []);
            } catch (error) {
                console.error("Error fetching trusts", error);
                setTrusts([]);
            } finally {
                setLoading(false);
            }
        };
        fetchTrusts();
    }, []);

    return (
        <div className="trust-lists-page">
            <div className="container">
                <div className="main-headings">
                    <h2>Find Trusts</h2>
                    <p>Select a verified trust to send your donation request.</p>
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '50px', color: '#64748b' }}>Loading trusts...</div>
                ) : (
                    <div className="all-container">
                        {trusts.map(trust => {
                            const trustId = (trust.id || trust._id).toString();

                            // Use local overrides if any
                            const savedPhoto = localStorage.getItem(`trustPhoto_${trustId}`);
                            const savedInfoRaw = localStorage.getItem(`trustInfo_${trustId}`);
                            let savedInfo = {};
                            try { if (savedInfoRaw) savedInfo = JSON.parse(savedInfoRaw); } catch (e) { }

                            const trustName = savedInfo.trust_name || trust.trust_name || trust.name;
                            const trustPhoto = savedPhoto || trust.trust_photo || trust.image || "https://via.placeholder.com/400x300?text=No+Image";
                            const trustCity = savedInfo.city || trust.city || "Chennai";
                            const trustAddress = savedInfo.trust_address || trust.trust_address || trust.address || "Address";
                            const trustContact = savedInfo.mobile_number || trust.mobile_number || trust.mobile || "9999999999";

                            return (
                                <div key={trustId} className="premium-card">
                                    <div className="image-wrapper">
                                        <img src={trustPhoto} alt={trustName} />
                                        <div className="verified-badge">✓ VERIFIED</div>
                                    </div>
                                    
                                    <div className="details">
                                        <h3 className="trust-name">{trustName}</h3>
                                        
                                        <div className="info-group">
                                            <div className="info-item">
                                                <span className="label">MOBILE</span>
                                                <span className="value">{trustContact}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="label">ADDRESS</span>
                                                <span className="value">{trustAddress}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="label">CITY</span>
                                                <span className="value">{trustCity}</span>
                                            </div>
                                        </div>

                                        <button
                                            className="donate-btn-large"
                                            onClick={() => {
                                                localStorage.setItem('lastSelectedTrustId', trustId);
                                                navigate(`/donor/create?trust_id=${trustId}`);
                                            }}
                                        >
                                            Donate Now
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}

export default TrustLists;
