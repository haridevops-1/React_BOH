import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../../styles/pages/Auth.css";

function Login() {
  const [role, setRole] = useState("donor");
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // --- SKIP LOGIN IF ALREADY LOGGED IN WITHIN 30 MINS ---
  useEffect(() => {
    const userRole = localStorage.getItem("userRole");
    const authToken = localStorage.getItem("authToken");
    const loginTimestamp = localStorage.getItem("loginTimestamp");

    if (userRole && authToken && loginTimestamp) {
      const currentTime = Date.now();
      const thirtyMinutesInMs = 30 * 60 * 1000;

      if (currentTime - parseInt(loginTimestamp) < thirtyMinutesInMs) {
        // Still within 30 mins, go to dashboard
        if (userRole === "donor") navigate("/donor/dashboard");
        else if (userRole === "trust") navigate("/trust/dashboard");
        else navigate("/admin/dashboard");
      } else {
        // Expired, clear it
        localStorage.clear();
      }
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Beginner friendly: Clear old session data to prevent access errors
    localStorage.clear();

    try {
      const url =
        role === "donor"
          ? "https://bridge-of-hope-backend-r53q.vercel.app/api/donor/login"
          : role === "trust"
            ? "https://bridge-of-hope-backend-r53q.vercel.app/api/trust/login"
            : "https://bridge-of-hope-backend-r53q.vercel.app/api/admin/login";

      const payload = {
        password: formData.password,
      };
      
      // We map the 'email' state to what the backend needs
      if (role === "trust") {
        payload.email_id = formData.email; // Trust backend wants 'email_id'
      } else {
        payload.email = formData.email;    // Donor backend wants 'email'
      }

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      console.log("access_token: ", data.access_token);

      if (!response.ok) {
        throw new Error(data.message || data.detail || "Login failed");
      }

      localStorage.setItem("userRole", role);
      localStorage.setItem(
        "userId",
        data.id || data.donor_id || data.trust_id || "1",
      );
      localStorage.setItem("authToken", data.access_token || "dummy-token");
      localStorage.setItem("userName", data.name || "User");

      // Save the exact time the user logged in (for 30-minute auto-logout)
      localStorage.setItem("loginTimestamp", Date.now().toString());

      if (role === "donor") navigate("/donor/dashboard");
      else if (role === "trust") navigate("/trust/dashboard");
      else navigate("/admin/dashboard");

      window.dispatchEvent(new Event("storage"));
    } catch (err) {
      setError(err.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="headings">
          <h3>Welcome Back</h3>
          <p>Login to continue your mission</p>
        </div>

        <div className="role-toggle">
          <button
            className={`toggle-btn ${role === "donor" ? "active" : ""}`}
            onClick={() => setRole("donor")}
          >
            Donor
          </button>
          <button
            className={`toggle-btn ${role === "trust" ? "active" : ""}`}
            onClick={() => setRole("trust")}
          >
            Trust
          </button>
          <button
            className={`toggle-btn ${role === "admin" ? "active" : ""}`}
            onClick={() => setRole("admin")}
          >
            Admin
          </button>
        </div>

        <form className="auth-form" onSubmit={handleLogin}>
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
            <label>Email Address</label>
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
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="btn-section">
            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </div>
        </form>

        <p className="auth-link">
          Don't have an account? <NavLink to="/signup">Sign up</NavLink>
        </p>
      </div>
    </div>
  );
}

export default Login;
