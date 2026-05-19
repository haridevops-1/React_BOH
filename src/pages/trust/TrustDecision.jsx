import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import StatusBox from "../../components/common/StatusBox";
import "../../styles/pages/TrustUpdate.css"; // Reusing the refined card styles

function TrustDecision() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [donation, setDonation] = useState(null);
  const [loading, setLoading] = useState(true);

  // Rejection Section State
  const [showRejectionBox, setShowRejectionBox] = useState(false);
  const [rejectReason, setRejectReason] = useState("");

  // 1. Load donation details (Reference from scripts/trust_decision.js)
  useEffect(() => {
    const fetchDonation = async () => {
      try {
        const token = localStorage.getItem("authToken");
        const response = await fetch(
          `https://bridge-of-hope-backend-r53q.vercel.app/api/donor/donations/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        if (response.ok) {
          const data = await response.json();
          setDonation(data);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error loading info:", error);
        setLoading(false);
      }
    };
    fetchDonation();
  }, [id]);

  // 2. Submit Decision (Reference from scripts/trust_decision.js)
  const handleDecision = async (selectedStatus, reason = null) => {
    try {
      const token = localStorage.getItem("authToken");

      const payload = { status: selectedStatus };
      if (reason) payload.reject_reason = reason;

      const response = await fetch(
        `https://bridge-of-hope-backend-r53q.vercel.app/api/trust/donations/${id}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        },
      );

      if (response.ok) {
        alert("Success! Your decision has been saved.");
        navigate("/trust/dashboard");
      } else {
        const errorData = await response.json();
        alert(
          "Failed to save decision: " + (errorData.detail || "Server error"),
        );
      }
    } catch (error) {
      console.error("Connection error:", error);
      alert("Error: Could not connect to the server.");
    }
  };

  if (loading)
    return (
      <div style={{ padding: "100px", textAlign: "center" }}>
        Loading Donation Details...
      </div>
    );
  if (!donation)
    return (
      <div style={{ padding: "100px", textAlign: "center" }}>
        Donation not found.
      </div>
    );

  return (
    <div className="trust-update-page-modern">
      <div className="container">
        {/* TOP CARD: Request Details */}
        <div className="details-card-white">
          <div className="card-header">
            <h2>Donation Request</h2>
            <p>Review the donation details and take action</p>
          </div>

          <div className="details-grid-layout">
            <div className="detail-box">
              <span className="label-text">DONOR NAME:</span>
              <span className="value-text">{donation.name || "Anonymous"}</span>
            </div>
            <div className="detail-box">
              <span className="label-text">FOOD ITEM:</span>
              <span className="value-text">{donation.food_name}</span>
            </div>
            <div className="detail-box">
              <span className="label-text">VEG/NON-VEG:</span>
              <div className="value-pill" style={{ marginTop: "5px" }}>
                <StatusBox status={donation.category || "Veg"} />
              </div>
            </div>
            <div className="detail-box">
              <span className="label-text">QUANTITY:</span>
              <span className="value-text">{donation.approx_quantity}</span>
            </div>
            <div className="detail-box">
              <span className="label-text">CONTACT:</span>
              <span className="value-text">{donation.mobile_number}</span>
            </div>
            <div className="detail-box">
              <span className="label-text">CITY:</span>
              <span className="value-text">{donation.city}</span>
            </div>
            <div className="detail-box full-span">
              <span className="label-text">PICKUP ADDRESS:</span>
              <span className="value-text">{donation.address}</span>
            </div>
            <div className="detail-box full-span">
              <span className="label-text">SCHEDULED PICKUP:</span>
              <span
                className="value-text"
                style={{ color: "#0f3966", fontWeight: "800" }}
              >
                {donation.scheduled_time
                  ? new Date(donation.scheduled_time).toLocaleString()
                  : "Not specified"}
              </span>
            </div>
          </div>
        </div>

        {/* BOTTOM CARD: Actions */}
        <div className="actions-card-white">
          <div className="action-header">
            <h3>SELECT ACTION</h3>
          </div>

          {!showRejectionBox ? (
            <div
              className="decision-flex-btns"
              style={{ display: "flex", gap: "20px" }}
            >
              <button
                onClick={() => handleDecision("accepted")}
                className="hollow-action-btn"
                style={{ borderColor: "#10b981", color: "#10b981", flex: 1 }}
              >
                Accept Donation
              </button>
              <button
                onClick={() => setShowRejectionBox(true)}
                className="hollow-action-btn"
                style={{ borderColor: "#ef4444", color: "#ef4444", flex: 1 }}
              >
                Reject Donation
              </button>
            </div>
          ) : (
            <div className="rejection-flow">
              <label
                style={{
                  display: "block",
                  marginBottom: "10px",
                  fontSize: "14px",
                  fontWeight: "700",
                  color: "#64748b",
                }}
              >
                REASON FOR REJECTION
              </label>
              <textarea
                placeholder="Please provide a reason..."
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                style={{
                  width: "100%",
                  minHeight: "100px",
                  padding: "15px",
                  borderRadius: "10px",
                  border: "1px solid #e2e8f0",
                  marginBottom: "20px",
                }}
              ></textarea>
              <div style={{ display: "flex", gap: "15px" }}>
                <button
                  className="hollow-action-btn"
                  style={{ borderColor: "#ef4444", color: "#ef4444", flex: 1 }}
                  onClick={() => handleDecision("rejected", rejectReason)}
                >
                  Confirm Reject
                </button>
                <button
                  className="hollow-action-btn"
                  style={{ borderColor: "#64748b", color: "#64748b", flex: 1 }}
                  onClick={() => setShowRejectionBox(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TrustDecision;
