import { useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import '../../styles/pages/LandingPage.css';

// Import images
import heroImg from '../../assets/front-view-box-being-prepared-with-food-donation.jpg';
import whyImg from '../../assets/smiley-volunteers-with-gloves-handing-boxes-with-food-donation.jpg';
import howImg from '../../assets/smiley-volunteers-with-gloves-handing-boxes-with-food-donation.jpg'; // Using same as placeholder or pick another

function LandingPage() {
  const navigate = useNavigate();

  // --- REMOVED AUTOMATIC REDIRECT ---
  // The user wants to see the landing page first, even if logged in.
  useEffect(() => {
    // No redirect logic here anymore
  }, []);

  return (
    <div className="landing-page">
      {/* 🚀 Hero Section */}
      <section className="top-container">
        <div className="hero-banner" style={{ backgroundImage: `url(${heroImg})` }}>
          <div className="overlay"></div>
          <div className="hero-text">
            <h1>A meal shared is a <span>smile shared</span></h1>
            <p>Your small act of kindness brings hope to those in need. Join us in making a difference today.</p>
          </div>
        </div>
      </section>

      {/* 📂 Why Section */}
      <div className="container">
        <div className="form-card">
          <div className="card-image">
            <img src={whyImg} alt="Why BridgeOfHope" />
          </div>
          <div className="card-text">
            <div className="section-header">
              <div className="header-line"></div>
              <h2>Why BridgeOfHope</h2>
            </div>
            <details>
              <summary>Stop Food Waste</summary>
              <p>We help reduce global food waste by connecting surplus food to those who need it.</p>
            </details>
            <details>
              <summary>Bridge The Gap</summary>
              <p>Our platform acts as a direct link between donors and verified charitable trusts.</p>
            </details>
            <details>
              <summary>Feed with Dignity</summary>
              <p>We ensure that every meal provided is fresh and delivered with respect.</p>
            </details>
            <details>
              <summary>Local Impact</summary>
              <p>Your donations help people right in your local community.</p>
            </details>
          </div>
        </div>

        {/* 🛠️ How It Works Section */}
        <div className="form-card reverse">
          <div className="card-image">
            <img src={howImg} alt="How It Works" />
          </div>
          <div className="card-text">
            <div className="section-header">
              <div className="header-line"></div>
              <h2>How It Works</h2>
            </div>
            <details>
              <summary>List Your Donation</summary>
              <p>Quickly list your surplus food with details about quantity and pickup time.</p>
            </details>
            <details>
              <summary>Trust Is Notified</summary>
              <p>Nearby verified trusts receive a notification and can accept your request.</p>
            </details>
            <details>
              <summary>Pickup & Track</summary>
              <p>The trust picks up the food, and you can track the delivery in real-time.</p>
            </details>
            <details>
              <summary>See the Impact</summary>
              <p>Get notified once the food is successfully delivered and shared.</p>
            </details>
          </div>
        </div>
      </div>

      {/* 🌍 Impact Section */}
      <section className="impact-section">
        <h2>Make an Impact Today</h2>
        <p>
          Join thousands of donors and trusts working together to end food waste and hunger. 
          Your contribution, no matter how small, makes a significant difference in someone's life.
        </p>
        <NavLink to="/signup" className="pill-cta">Get Started</NavLink>
      </section>

      {/* ✍️ Founder Story Section */}
      <section className="founder-story-section">
        <div className="container">
          <h2>Why I Built This</h2>
          <div className="story-card-premium">
            <p>
              I saw so much food being wasted during my time in the city, while so many people went hungry just a 
              few blocks away. I realized the problem wasn't a lack of food, but a lack of connection. 
              Bridge Of Hope was built to be that connection—a simple way for anyone to turn waste into want 
              and shared smiles.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
