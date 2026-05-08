import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../../styles/pages/Auth.css";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    mobile: "",
    city: "",
    pincode: "",
    password: "",
    confirmPassword: "",
    fullName: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    localStorage.clear();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      const url = "https://bridge-of-hope-backend-r53q.vercel.app/api/donor/signup";

      const payload = {
        Firstname: formData.fullName.split(" ")[0] || formData.fullName,
        Lastname: formData.fullName.split(" ").slice(1).join(" ") || " ",
        email: formData.email,
        mobile_number: formData.mobile,
        city: formData.city,
        Pincode: formData.pincode,
        password: formData.password,
        username: formData.username
      };

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.detail || "Registration failed");
      }

      alert("Donor registered successfully!");
      navigate("/login");
    } catch (err) {
      setError(err.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container" style={{ maxWidth: "500px" }}>
        <div className="headings">
          <h3>Create Donor Account</h3>
          <p>Join us and start making a difference.</p>
        </div>

        <form className="auth-form" onSubmit={handleSignup}>
          {error && (
            <div
              style={{
                color: "red",
                marginBottom: "10px",
                textAlign: "center",
              }}
            >
              {error}
            </div>
          )}

          <div>
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Choose a username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>Mobile Number</label>
            <input
              type="tel"
              name="mobile"
              placeholder="Enter mobile number"
              value={formData.mobile}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>City</label>
            <input
              type="text"
              name="city"
              placeholder="Enter your city"
              value={formData.city}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>Pincode</label>
            <input
              type="text"
              name="pincode"
              placeholder="6-digit pincode"
              value={formData.pincode}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <div className="btn-section">
            <button type="submit" disabled={loading}>
              {loading ? "Signing up..." : "Signup"}
            </button>
          </div>
        </form>

        <p className="auth-link">
          Already have an account? <NavLink to="/login">Login</NavLink>
        </p>
        <p style={{ textAlign: "center", marginTop: "10px", fontSize: "14px" }}>
          Are you a Trust? <NavLink to="/trust-signup">Register as Trust</NavLink>
        </p>
      </div>
    </div>
  );
}

export default Signup;
