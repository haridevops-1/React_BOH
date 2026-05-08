import { NavLink } from 'react-router-dom';
import '../../styles/components/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-row">
          {/* Section 1: Brand Info */}
          <div className="footer-col">
            <h3>Bridge Of Hope</h3>
            <p>
              Connecting surplus food with those who need it most. Bridging
              Hearts, Filling Plates.
            </p>
          </div>

          {/* Section 2: Quick Links */}
          <div className="footer-col">
            <h4>Navigation</h4>
            <ul>
              <li><NavLink to="/about">About Us</NavLink></li>
              <li><NavLink to="/login">Login</NavLink></li>
            </ul>
          </div>

          {/* Section 3: Contact Info */}
          <div className="footer-col" id="contact">
            <h4>Contact Us</h4>
            <p>Email: bridgeofhope@gmail.com</p>
            <p>Phone: +91 93609 23188</p>
            <p>Location: Chennai, Tamil Nadu, India</p>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="footer-bottom">
          <p>
            &copy; 2026 Bridge Of Hope | Developed by
            <strong> Hariharan Ravi</strong>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
