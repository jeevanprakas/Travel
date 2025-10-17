import React from 'react';

const About = () => {
  return (
    <section id="about" style={styles.section}>
      <h2>About Travel</h2>
      <p>
        Welcome to Travel, your ultimate companion for exploring the world. We provide curated experiences,
        insider tips, and seamless booking for unforgettable adventures. Whether you're seeking serene beaches,
        bustling cities, or hidden gems, we're here to make your journey memorable.
      </p>
    </section>
  );
};

const styles = {
  section: {
    padding: '2rem',
    textAlign: 'center',
    backgroundColor: '#f9f9f9',
  },
};

export default About;
