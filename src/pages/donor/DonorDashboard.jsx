import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import StatsCard from "../../components/dashboard/StatsCard";
import GreetingBanner from "../../components/dashboard/GreetingBanner";
import LinkCard from "../../components/dashboard/LinkCard";
import StatusBox from "../../components/common/StatusBox";
import Table from "../../components/common/Table";
import "../../styles/pages/DonorDashboard.css";

function DonorDashboard() {
  const navigate = useNavigate();
  const tableHeaders = [
    "Trust Name",
    "Food Item",
    "Category",
    "Quantity",
    "Address",
    "Status",
    "Date",
    "Action",
  ];

  const [stats, setStats] = useState([]);
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const donorId = localStorage.getItem("userId") || "1";
        const token = localStorage.getItem("authToken");

        // 1. Fetch Stats
        const statsResponse = await fetch(
          `https://bridge-of-hope-backend-r53q.vercel.app/api/donor/dashboard?donor_id=${donorId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
        const statsData = await statsResponse.json();

        // 2. Fetch Donations List
        const listResponse = await fetch(
          `https://bridge-of-hope-backend-r53q.vercel.app/api/donor/donations?donor_id=${donorId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
        const listData = await listResponse.json();
        const list = Array.isArray(listData)
          ? listData
          : listData.donations || [];

        // Calculate counts from the live list for accuracy
        const pendingCount = list.filter(
          (d) => !d.status || d.status.toLowerCase() === "pending",
        ).length;
        const acceptedCount = list.filter((d) =>
          ["accepted", "reached", "picked up"].includes(
            d.status?.toLowerCase(),
          ),
        ).length;
        const completedCount = list.filter(
          (d) => d.status?.toLowerCase() === "completed",
        ).length;
        const rejectedCount = list.filter(
          (d) => d.status?.toLowerCase() === "rejected",
        ).length;

        setStats([
          {
            title: "PENDING REQUESTS",
            value: pendingCount.toString(),
            type: "pending",
            link: "/donor/my-donations",
            label: "View Pending",
          },
          {
            title: "ACCEPTED DONATIONS",
            value: acceptedCount.toString(),
            type: "success",
            link: "/donor/my-donations",
            label: "View Accepted",
          },
          {
            title: "REJECTED",
            value: rejectedCount.toString(),
            type: "danger",
            link: "/donor/my-donations",
            label: "View Rejected",
          },
          {
            title: "COMPLETED DONATIONS",
            value: completedCount.toString(),
            type: "total",
            link: "/donor/my-donations",
            label: "View Completed",
          },
        ]);

        // Hide completed donations from the recent table
        setDonations(
          list.filter((d) => d.status?.toLowerCase() !== "completed"),
        );
      } catch (error) {
        console.error("API error", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading)
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        Loading Dashboard...
      </div>
    );

  return (
    <div className="donor-dashboard-page">
      <div className="container">
        <div className="top-headings">
          <div className="welcome-flex-centered">
            <h3>Welcome Back, {localStorage.getItem("userName") || "Donor"}</h3>
            <p>
              Thank you for helping reduce food waste and feed people in need.
            </p>
          </div>
        </div>

        <GreetingBanner
          title="Welcome to BridgeOfHope!"
          subtitle="To start making an impact, follow these steps:"
          steps={[
            "List your surplus food details",
            "Select a donor trust to receive it",
            "Arrange a safe meal pickup",
          ]}
        />

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        <div className="dashboard-details">
          <LinkCard
            title="Create Donation"
            description="Add a new food donation request for nearby trusts."
            btnText="Find Trust"
            link="/donor/find-trusts"
          />
          <LinkCard
            title="My Donation"
            description="View all donations with live status updates."
            btnText="View Donations"
            link="/donor/my-donations"
          />
        </div>

        <section className="my-donations">
          <h3>My Recent Donations</h3>
          <Table
            headers={tableHeaders}
            data={donations}
            renderRow={(donation) => (
              <tr key={donation.id}>
                <td>{donation.trust_name || "Assigned Trust"}</td>
                <td>{donation.food_name || donation.food}</td>
                <td>{donation.category}</td>
                <td>{donation.approx_quantity || donation.qty}</td>
                <td>{donation.address || donation.pickup_address}</td>
                <td>
                  <StatusBox status={donation.status} />
                </td>
                <td>
                  {donation.created_at
                    ? new Date(donation.created_at).toLocaleDateString()
                    : "-"}
                </td>
                <td>
                  <button
                    className="table-action-btn"
                    onClick={() => navigate(`/donor/track/${donation.id}`)}
                  >
                    Track
                  </button>
                </td>
              </tr>
            )}  
          />
        </section>
      </div>
    </div>
  );
}

export default DonorDashboard;
