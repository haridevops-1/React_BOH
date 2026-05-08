import { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import '../../styles/components/Navbar.css';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState(localStorage.getItem('userRole'));

  useEffect(() => {
    // --- GLOBAL 30-MINUTE AUTO-LOGOUT CHECK ---
    const checkSession = () => {
      const loginTimestamp = localStorage.getItem('loginTimestamp');
      if (loginTimestamp) {
        const currentTime = Date.now();
        const thirtyMinutesInMs = 30 * 60 * 1000;
        
        if (currentTime - parseInt(loginTimestamp) > thirtyMinutesInMs) {
          localStorage.clear();
          setUserRole(null);
          alert('Your session has expired (30 minutes). Please login again.');
          navigate('/login');
        }
      }
    };

    // Check once on load
    checkSession();

    // Check every 1 minute in background
    const interval = setInterval(checkSession, 60000);

    // Listen for storage changes
    const handleStorageChange = () => {
      setUserRole(localStorage.getItem('userRole'));
    };
    window.addEventListener('storage', handleStorageChange);
    
    setUserRole(localStorage.getItem('userRole'));

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [location, navigate]);

  const handleLogout = () => {
    localStorage.clear();
    setUserRole(null);
    alert('Logged out successfully!');
    navigate('/');
  };

  const isAuthPage = ['/login', '/signup', '/trust-signup'].includes(location.pathname);

  // 1. Home / Landing Page Navbar
  if (location.pathname === '/' || isAuthPage) {
    return (
      <header className="navbar">
        <div className="nav-inner navbar-container">
          <div className="logo">
            <NavLink to="/"><h1>Bridge Of Hope</h1></NavLink>
          </div>
          <nav className="nav-links">
            <NavLink to="/about">About</NavLink>
            {!isAuthPage && <NavLink to="/login">Login</NavLink>}
          </nav>
        </div>
      </header>
    );
  }

  // 2. Donor Dashboard Navbar
  if (userRole === 'donor' || location.pathname.startsWith('/donor')) {
    return (
      <header className="navbar">
        <div className="nav-inner navbar-container">
          <div className="logo">
            <NavLink to="/donor/dashboard"><h1>Bridge Of Hope</h1></NavLink>
          </div>
          <nav className="nav-links">
            <NavLink to="/donor/dashboard">Home</NavLink>
            <NavLink to="/donor/find-trusts">Find Trusts</NavLink>
            <NavLink to="/donor/my-donations">My donations</NavLink>
            <NavLink to="/donor/profile">Edit profile</NavLink>
            <NavLink to="/" onClick={handleLogout}>Log out</NavLink>
          </nav>
        </div>
      </header>
    );
  }

  // 3. Trust Dashboard Navbar
  if (userRole === 'trust' || location.pathname.startsWith('/trust')) {
    return (
      <header className="navbar">
        <div className="nav-inner navbar-container">
          <div className="logo">
            <NavLink to="/trust/dashboard"><h1>Bridge Of Hope</h1></NavLink>
          </div>
          <nav className="nav-links">
            <NavLink to="/trust/dashboard">Home</NavLink>
            <NavLink to="/trust/profile">Edit profile</NavLink>
            <NavLink to="/" onClick={handleLogout}>Log out</NavLink>
          </nav>
        </div>
      </header>
    );
  }

  // 4. Admin Navbar
  if (userRole === 'admin' || location.pathname.startsWith('/admin')) {
    return (
        <header className="navbar">
          <div className="nav-inner navbar-container">
            <div className="logo">
              <NavLink to="/admin/dashboard"><h1>Bridge Of Hope</h1></NavLink>
            </div>
            <nav className="nav-links">
              <NavLink to="/" onClick={handleLogout}>Log out</NavLink>
            </nav>
          </div>
        </header>
      );
  }

  // Fallback
  return (
    <header className="navbar">
      <div className="nav-inner navbar-container">
        <div className="logo">
          <NavLink to="/"><h1>Bridge Of Hope</h1></NavLink>
        </div>
        <nav className="nav-links">
          <NavLink to="/about">About</NavLink>
          <NavLink to="/login">Login</NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
