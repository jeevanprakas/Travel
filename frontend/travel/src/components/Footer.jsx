import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p>&copy; 2025 Travel. All rights reserved.</p>
      <div>
        <a href="#privacy" style={styles.link}>Privacy Policy</a> | 
        <a href="#terms" style={styles.link}>Terms of Service</a>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: '#333',
    color: 'white',
    textAlign: 'center',
    padding: '1rem',
  },
  link: {
    color: 'white',
    margin: '0 0.5rem',
    textDecoration: 'none',
  },
};

export default Footer;
