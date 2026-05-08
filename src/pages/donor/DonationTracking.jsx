import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "../../styles/pages/DonationTracking.css";

function DonationTracking() {
  const { id } = useParams();
  const [trackingData, setTrackingData] = useState(null);
  const [loading, setLoading] = useState(true);

  const steps = ["Requested", "Accepted", "Reached", "Picked Up", "Completed"];

  useEffect(() => {
    const fetchTracking = async () => {
      try {
        const donorId = localStorage.getItem("userId");
        const token = localStorage.getItem("authToken");

        const response = await fetch(
          `https://bridge-of-hope-backend-r53q.vercel.app/api/donor/donations?donor_id=${donorId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          },
        );
        const data = await response.json();
        const list = Array.isArray(data) ? data : data.donations || [];

        if (response.ok) {
          const donation = list.find((d) => (d.id || d._id).toString() === id);

          if (donation) {
            const status = donation.status?.toLowerCase() || "pending";
            let currentStep = 1;
            if (["accepted", "accept"].includes(status)) currentStep = 2;
            else if (status === "reached") currentStep = 3;
            else if (status === "picked up") currentStep = 4;
            else if (status === "completed") currentStep = 5;

            setTrackingData({
              foodType: donation.food_name || donation.food || "Food Item",
              quantity: donation.approx_quantity || donation.qty || "N/A",
              address: donation.address || "Pickup Address",
              trust: donation.trust_name || "Assigned Trust",
              currentStep: currentStep,
            });
          }
        }
      } catch (error) {
        console.error("Error fetching tracking data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTracking();
  }, [id]);

  if (loading)
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        Loading Tracking Details...
      </div>
    );
  if (!trackingData)
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        No donation to track.
      </div>
    );

  return (
    <div className="donation-tracking-page">
      <div className="container">
        <div className="page-header">
          <h2>Donation Tracking</h2>
          <p>Track the live status of your food donation</p>
        </div>

        <div className="card-wrapper">
          <div className="donation-card">
            <div className="donation-info">
              <div className="info-box">
                <span>Food Type</span>
                {trackingData.foodType}
              </div>
              <div className="info-box">
                <span>Quantity</span>
                {trackingData.quantity}
              </div>
              <div className="info-box">
                <span>Pickup Address</span>
                {trackingData.address}
              </div>
              <div className="info-box">
                <span>Assigned Trust</span>
                {trackingData.trust}
              </div>
            </div>

            <div className="status-tracker">
              <h3>Donation Status</h3>

              <div className="timeline">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className={`step ${index + 1 <= trackingData.currentStep ? "active" : ""}`}
                  >
                    <div className="circle">{index + 1}</div>
                    <p>{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="status-message">
              Your donation has been {steps[trackingData.currentStep - 1]}.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DonationTracking;
