// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// const Hero = () => {
//   const navigate = useNavigate();

//   return (
//     <section style={styles.hero}>
//       <h2>Explore the World with Travel</h2>
//       <p>Your adventure starts here. Discover amazing places and unique experiences.</p>
//       <button style={styles.button} onClick={() => navigate('/login')}>Get Started</button>
//     </section>
//   );
// };

// const styles = {
//   hero: {
//     backgroundImage: 'url(https://wallpapers.com/images/hd/travel-hd-axhrsecphqby11wk.jpg)',
//     backgroundSize: 'cover',
//     backgroundPosition: 'center',
//     color: 'white',
//     padding: '6rem 2rem',
//     textAlign: 'center',
//   },
//   button: {
//     marginTop: '1.5rem',
//     padding: '0.75rem 2rem',
//     fontSize: '1rem',
//     backgroundColor: '#0077cc',
//     border: 'none',
//     borderRadius: '4px',
//     color: 'white',
//     cursor: 'pointer',
//   },
// };

// export default Hero;




import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();

  const images = [
    'https://wallpapers.com/images/hd/travel-hd-axhrsecphqby11wk.jpg',
    'https://wallpapers.com/images/hd/hd-wallpaper-travel-j1qko25gehb442dh.webp',
    'https://wallpapers.com/images/hd/free-travel-wallpaper-background-nyis8xlyhu00y5ym.webp',
    'https://wallpapers.com/images/high/safari-horizon-travel-aesthetic-2q1nr4fhayfl8b5o.webp',
    'https://wallpapers.com/images/high/travel-hd-pmvv075molj0q85y.webp'
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section
      style={{
        ...styles.hero,
        backgroundImage: `url(${images[currentImage]})`,
        transition: 'background-image 1s ease-in-out',
      }}
    >
      <h2>Explore the World with Travel</h2>
      <p>Your adventure starts here. Discover amazing places and unique experiences.</p>
      <button style={styles.button} onClick={() => navigate('/login')}>
        Get Started
      </button>
    </section>
  );
};

const styles = {
  hero: {
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    color: 'white',
    padding: '6rem 2rem',
    textAlign: 'center',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    marginTop: '1.5rem',
    padding: '0.75rem 2rem',
    fontSize: '1rem',
    backgroundColor: '#0077cc',
    border: 'none',
    borderRadius: '4px',
    color: 'white',
    cursor: 'pointer',
  },
};

export default Hero;
