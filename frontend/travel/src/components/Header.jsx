import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Header = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    toast.success('Logged out successfully!');
    navigate('/');
  };

  return (
    <header style={styles.header}>
      <img src="/logo%20p.jpg" alt="Travel Logo" style={styles.logo} />
      <nav>
        <ul style={styles.navList}>
          <li><Link to="/" style={styles.navItem}>Home</Link></li>
          <li><Link to="/destinations" style={styles.navItem}>Destinations</Link></li>
          <li><a href="#about" style={styles.navItem}>About</a></li>
          <li><a href="#contact" style={styles.navItem}>Contact</a></li>
          {token ? (
            <li><button onClick={handleLogout} style={styles.logoutButton}>Logout</button></li>
          ) : (
            <li><Link to="/login" style={styles.navItem}>Login</Link></li>
          )}
        </ul>
      </nav>
    </header>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    backgroundImage: 'url(https://source.unsplash.com/1600x200/?travel,adventure)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundColor: 'rgba(0, 119, 204, 0.7)',
    color: 'white',
    position: 'relative',
  },
  logo: {
    margin: 0,
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid rgba(255, 255, 255, 0.3)',
  },
  navList: {
    listStyle: 'none',
    display: 'flex',
    gap: '1rem',
    margin: 0,
    padding: 0,
  },
  navItem: {
    color: 'white',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
  logoutButton: {
    backgroundColor: 'transparent',
    border: 'none',
    color: 'white',
    fontWeight: 'bold',
    cursor: 'pointer',
    fontSize: 'inherit',
  },
};

export default Header;
