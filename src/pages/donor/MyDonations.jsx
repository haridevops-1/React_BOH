import { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import StatusBox from '../../components/common/StatusBox';
import Table from '../../components/common/Table';
import '../../styles/pages/MyDonations.css';

function MyDonations() {
    const navigate = useNavigate();
    const headers = ["Trust", "Food Type", "Veg/Non-veg", "Quantity", "Pickup Address", "Status", "Reason", "Date", "Action"];
    const [donations, setDonations] = useState([]);
    const [loading, setLoading] = useState(true);
    

    useEffect(() => {
        const fetchData = async () => {
            try {
                const donorId = localStorage.getItem('userId') || '1';
                const token = localStorage.getItem('authToken');
                
                // 1. Fetch Trusts (to get names)
                const trustsResponse = await fetch(`https://bridge-of-hope-backend-r53q.vercel.app/api/donor/all_trusts`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const trustsData = await trustsResponse.json();
                const trustMap = {};
                if (Array.isArray(trustsData)) {
                    trustsData.forEach(t => {
                        trustMap[t.id] = t.trust_name;
                    });
                }

                // 2. Fetch Donations
                const response = await fetch(`https://bridge-of-hope-backend-r53q.vercel.app/api/donor/donations?donor_id=${donorId}`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    }
                });
                const data = await response.json();

                if (!response.ok) throw new Error("Failed to fetch donations");

                // Handle both array and object response formats
                const list = Array.isArray(data) ? data : (data.donations || []);
                const enrichedList = list.map(don => ({
                    ...don,
                    trustName: trustMap[don.trust_id] || "Assigned Trust"
                }));
                setDonations(enrichedList);
            } catch (error) {
                console.error("API error", error);
                setDonations([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return <div style={{ padding: "50px", textAlign: "center" }}>Loading Donations...</div>;
    }

    return (
        <div className="my-donations-page">
            <div className="back-button" style={{ padding: '20px 50px', background: '#eef2f6', display: 'flex', gap: '10px', alignItems: 'center' }}>
                <NavLink to="/donor/dashboard" style={{ color: '#0f3966', textDecoration: 'none', fontWeight: 600 }}>Dashboard</NavLink>
                <span>/</span>
                <p id="pageTitle" style={{ margin: 0, color: '#64748b' }}>My Donations</p>
            </div>

            <div className="container" style={{ marginTop: '30px' }}>
                <Table 
                    headers={headers}
                    data={donations}
                    renderRow={(don) => (
                        <tr key={don.id}>
                            <td>{don.trustName}</td>
                            <td>{don.food_name || don.food}</td>
                            <td><StatusBox status={don.category} /></td>
                            <td>{don.approx_quantity || don.qty}</td>
                            <td>{don.address}</td>
                            <td><StatusBox status={don.status} /></td>
                            <td>{don.reject_reason || "N/A"}</td>
                            <td>{new Date(don.created_at).toLocaleDateString()}</td>
                            <td>
                                <button 
                                    className="table-action-btn"
                                    onClick={() => navigate(`/donor/track/${don.id}`)}
                                >
                                    Track
                                </button>
                            </td>
                        </tr>
                    )}
                />
            </div>
        </div>
    );
};

export default MyDonations;
