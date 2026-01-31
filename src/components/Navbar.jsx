import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const Navbar = () => {
  const location = useLocation();
  const { user } = useUser();

  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>
        <span style={styles.icon}>💧</span>
        <span style={styles.brandText}>Hydration App</span>
      </div>
      
      {user && (
        <div style={styles.links}>
          <Link 
            to="/dashboard" 
            style={{
              ...styles.link,
              ...(location.pathname === '/dashboard' ? styles.activeLink : {})
            }}
          >
            Dashboard
          </Link>
          <Link 
            to="/profile" 
            style={{
              ...styles.link,
              ...(location.pathname === '/profile' ? styles.activeLink : {})
            }}
          >
            Profile
          </Link>
          <Link to="/" style={styles.logoutLink}>
            Logout
          </Link>
        </div>
      )}
    </nav>
  );
};

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 32px',
    backgroundColor: '#ffffff',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
    position: 'sticky',
    top: 0,
    zIndex: 100
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '20px',
    fontWeight: '700',
    color: '#1e293b'
  },
  icon: {
    fontSize: '24px'
  },
  brandText: {
    background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  },
  links: {
    display: 'flex',
    gap: '24px',
    alignItems: 'center'
  },
  link: {
    textDecoration: 'none',
    color: '#64748b',
    fontSize: '15px',
    fontWeight: '500',
    padding: '8px 16px',
    borderRadius: '8px',
    transition: 'all 0.3s ease'
  },
  activeLink: {
    backgroundColor: '#e0f2fe',
    color: '#0284c7'
  },
  logoutLink: {
    textDecoration: 'none',
    color: '#ffffff',
    fontSize: '15px',
    fontWeight: '500',
    padding: '8px 20px',
    borderRadius: '8px',
    backgroundColor: '#ef4444',
    transition: 'all 0.3s ease'
  }
};

export default Navbar;
