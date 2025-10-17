import React from 'react';
import { useNavigate } from 'react-router-dom';

const destinations = [
  {
    name: 'GOA',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=400&q=80',
    description: 'Beautiful beaches and vibrant culture.',
  },
  {
    name: 'USA',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80',
    description: 'A diverse nation with iconic landmarks.',
  },
  {
    name: 'New York',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=400&q=80',
    description: 'The city that never sleeps.',
  },
  {
    name: 'Paris',
    image: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?auto=format&fit=crop&w=400&q=80',
    description: 'The city of lights and romance.',
  },
  {
    name: 'Tokyo',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=400&q=80',
    description: 'A vibrant city of modern innovation.',
  },
  {
    name: 'Bali',
    image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?auto=format&fit=crop&w=400&q=80',
    description: 'Tropical beaches and rich culture.',
  },
  {
    name: 'Dubai',
    image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=400&q=80',
    description: 'Luxury and modernity in the desert.',
  },
  {
    name: 'London',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=400&q=80',
    description: 'Historic meets contemporary culture.',
  },
];

const FeaturedDestinations = () => {
  const navigate = useNavigate();

  return (
    <section style={styles.section}>
      <h2>Featured Destinations</h2>
      <div style={styles.grid}>
        {destinations.map((dest) => (
          <div key={dest.name} style={styles.card}>
            <img src={dest.image} alt={dest.name} style={styles.image} onClick={() => navigate(`/destinations/${dest.name.toLowerCase()}`)} />
            <h3>{dest.name}</h3>
            <p>{dest.description}</p>
            <div style={styles.buttonContainer}>
              <button style={styles.seeMoreButton} onClick={() => navigate(`/destinations/${dest.name.toLowerCase()}`)}>See More</button>
              <button style={styles.bookNowButton} onClick={() => navigate(`/booking/${dest.name.toLowerCase()}`)}>Book Now</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '2rem',
    textAlign: 'center',
  },
  grid: {
    display: 'flex',
    justifyContent: 'center',
    gap: '2rem',
    flexWrap: 'wrap',
  },
  card: {
    width: '300px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    borderRadius: '8px',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '1rem',
  },
  seeMoreButton: {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
  bookNowButton: {
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
};

export default FeaturedDestinations;
