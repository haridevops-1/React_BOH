import { NavLink } from 'react-router-dom';

function NotFound() {
  return (
    <div className="not-found-page" style={{ textAlign: 'center', padding: '100px 20px' }}>
      <h1 style={{ fontSize: '4rem', color: '#0f3966' }}>404</h1>
      <h2 style={{ marginBottom: '20px' }}>Oops! Page Not Found</h2>
      <p style={{ marginBottom: '30px', color: '#666' }}>The page you are looking for doesn't exist or has been moved.</p>
      <NavLink 
        to="/" 
        style={{ 
          padding: '12px 25px', 
          background: '#0f3966', 
          color: 'white', 
          textDecoration: 'none', 
          borderRadius: '8px' 
        }}
      >
        Go Back Home
      </NavLink>
    </div>
  );
}

export default NotFound;
