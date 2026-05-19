import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../../styles/pages/TrustUpdate.css";

function TrustUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();

  // 1. Component State
  const [donation, setDonation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  // Photo State
  const [photoPreview, setPhotoPreview] = useState(null);
  const [showPhotoSection, setShowPhotoSection] = useState(false);

  // 2. Fetch Data (Reference from scripts/trust_update.js)
  const fetchDetails = async () => {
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

  useEffect(() => {
    fetchDetails();
  }, [id]);

  // 3. Status Logic (Reference from scripts/trust_update.js)
  const handleStatusUpdate = async (newStatus) => {
    if (newStatus === "completed") {
      setShowPhotoSection(true);
      return;
    }

    setIsUpdating(true);
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(
        `https://bridge-of-hope-backend-r53q.vercel.app/api/trust/donations/${id}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: newStatus }),
        },
      );

      if (response.ok) {
        alert("Status updated to: " + newStatus);
        fetchDetails(); // Refresh to update button states
      } else {
        alert("Failed to update status.");
      }
    } catch (error) {
      alert("Network error.");
    } finally {
      setIsUpdating(false);
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhotoPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleFinalSubmit = async () => {
    if (!photoPreview) {
      alert("Please upload a photo proof of delivery.");
      return;
    }

    setIsUpdating(true);
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(
        `https://bridge-of-hope-backend-r53q.vercel.app/api/trust/donations/${id}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status: "completed",
            completion_image: photoPreview,
          }),
        },
      );

      if (response.ok) {
        alert("Success! Donation marked as completed.");
        navigate("/trust/dashboard");
      } else {
        alert("Error finalizing donation.");
      }
    } catch (error) {
      alert("Connection error.");
    } finally {
      setIsUpdating(false);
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

  const currentStatus = (donation.status || "accepted").toLowerCase();

  return (
    <div className="trust-update-page-modern">
      <div className="container">
        {/* TOP CARD: Donation Details */}
        <div className="details-card-white">
          <div className="card-header">
            <h2>Update Donation</h2>
            <p>Review the donation details and update its status</p>
            {["reached", "picked", "completed"].includes(currentStatus) && (
              <div className="status-time-note" style={{ marginTop: "10px" }}>
                <span
                  style={{
                    color: "#64748b",
                    fontWeight: "600",
                    fontSize: "14px",
                    background: "#e2e8f0",
                    padding: "5px 12px",
                    borderRadius: "6px",
                  }}
                >
                  Trust Reached location:{" "}
                  {new Date().toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                  })}
                </span>
              </div>
            )}
          </div>

          <div className="details-grid-layout">
            <div className="detail-box">
              <span className="label-text">FOOD ITEM:</span>
              <span className="value-text">
                {donation.food_name || "Food Item"}
              </span>
            </div>
            <div className="detail-box">
              <span className="label-text">QUANTITY:</span>
              <span className="value-text">
                {donation.approx_quantity || "N/A"}
              </span>
            </div>
            <div className="detail-box">
              <span className="label-text">DONOR NAME:</span>
              <span className="value-text">
                {donation.name || "Donor Name"}
              </span>
            </div>
            <div className="detail-box">
              <span className="label-text">CONTACT:</span>
              <span className="value-text">
                {donation.mobile_number || "N/A"}
              </span>
            </div>
            <div className="detail-box full-span">
              <span className="label-text">PICKUP ADDRESS:</span>
              <span className="value-text">
                {donation.address}, {donation.city}
              </span>
            </div>
          </div>
        </div>

        {/* BOTTOM CARD: Status Actions */}
        <div className="actions-card-white">
          <div className="action-header">
            <h3>UPDATE DONATION STATUS</h3>
          </div>

          <div className="status-flow-area">
            {currentStatus === "accepted" && (
              <button
                className="hollow-action-btn"
                onClick={() => handleStatusUpdate("reached")}
                disabled={isUpdating}
              >
                {isUpdating ? "Updating..." : "Reached Location"}
              </button>
            )}

            {currentStatus === "reached" && (
              <button
                className="hollow-action-btn"
                onClick={() => handleStatusUpdate("picked")}
                disabled={isUpdating}
              >
                {isUpdating ? "Updating..." : "Food Picked Up"}
              </button>
            )}

            {currentStatus === "picked" && !showPhotoSection && (
              <button
                className="hollow-action-btn"
                onClick={() => handleStatusUpdate("completed")}
                disabled={isUpdating}
              >
                Mark as Completed
              </button>
            )}

            {/* Photo Section (If triggered) */}
            {showPhotoSection && (
              <div className="photo-submission-area">
                <p className="photo-instruction">
                  Please upload a photo of the delivery to complete the process.
                </p>
                <div className="upload-container">
                  <input
                    type="file"
                    accept="image/*"
                    id="proofInput"
                    hidden
                    onChange={handlePhotoChange}
                  />
                  <label htmlFor="proofInput" className="modern-upload-label">
                    {photoPreview ? (
                      <img src={photoPreview} alt="Preview" />
                    ) : (
                      "📸 Tap to take/upload photo"
                    )}
                  </label>
                </div>
                <button
                  className="finalize-btn-large"
                  onClick={handleFinalSubmit}
                  disabled={isUpdating}
                >
                  {isUpdating ? "Saving..." : "Finalize Delivery"}
                </button>
              </div>
            )}

            {currentStatus === "completed" && (
              <div className="success-completion-msg">
                <span className="check-icon">✓</span>
                <p>This donation has been successfully completed!</p>
                <button
                  className="back-btn-dash"
                  onClick={() => navigate("/trust/dashboard")}
                >
                  Back to Dashboard
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrustUpdate;
