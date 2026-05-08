import '../../styles/pages/TrustDetails.css'; // Reusing some shared styles

function About() {
  return (
    <div className="about-page" style={{ padding: '50px 20px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ color: '#0f3966', marginBottom: '30px', textAlign: 'center' }}>About Bridge Of Hope</h1>
      
      <div className="about-content" style={{ lineHeight: '1.8', fontSize: '1.1rem' }}>
        <p>
          <strong>Bridge Of Hope</strong> is a platform dedicated to reducing food waste and ensuring that surplus food
          reaches those who need it most. We connect generous donors with verified NGOs and Trusts.
        </p>
        
        <h3 style={{ marginTop: '40px', color: '#0f3966' }}>Our Mission</h3>
        <p>
          Our mission is simple: to create a world where no edible food goes to waste while people go hungry.
          We provide a transparent, easy-to-use system for donors to contribute and for trusts to manage distributions.
        </p>

        <h3 style={{ marginTop: '40px', color: '#0f3966' }}>How it Works</h3>
        <ul style={{ marginLeft: '20px' }}>
          <li><strong>Donors:</strong> Create a donation request with food details and pickup location.</li>
          <li><strong>Trusts:</strong> Review nearby requests, accept them, and manage the collection and delivery.</li>
          <li><strong>Real-time Tracking:</strong> Both parties can track the progress of every donation.</li>
        </ul>
      </div>
    </div>
  );
}

export default About;
