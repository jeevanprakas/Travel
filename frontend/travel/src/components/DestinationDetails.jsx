import React from 'react';
import { useParams } from 'react-router-dom';

const places = {
  goa: [
    {
      name: 'Calangute Beach',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
      description: 'A popular beach in Goa known for its golden sands and water sports in Nightlife, shacks, seafood, flea markets and.',
      location: 'North Goa',
      distance: '18 km from Panaji',
    },
    {
      name: 'Baga Beach',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
      description: 'Famous for its nightlife and vibrant atmosphere.',
      location: 'North Goa',
      distance: '18 km from Panaji',
    },
    {
      name: 'Anjuna Beach',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80',
      description: 'Known for its flea market and hippie culture.',
      location: 'North Goa',
      distance: '20 km from Panaji',
    },
  ],
  usa: [
    {
      name: 'New York City',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=400&q=80',
      description: 'The city that never sleeps, with iconic landmarks like the Statue of Liberty.',
      location: 'New York',
      distance: '0 km from NYC center',
    },
    {
      name: 'Los Angeles',
      image: 'https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?auto=format&fit=crop&w=400&q=80',
      description: 'Home to Hollywood and beautiful beaches.',
      location: 'California',
      distance: '0 km from LA center',
    },
    {
      name: 'San Francisco',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80',
      description: 'Famous for the Golden Gate Bridge and Alcatraz.',
      location: 'California',
      distance: '0 km from SF center',
    },
  ],
  'new york': [
    {
      name: 'Times Square',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=400&q=80',
      description: 'The heart of NYC, always bustling with lights and people.',
      location: 'Manhattan',
      distance: '0 km from Times Square',
    },
    {
      name: 'Central Park',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80',
      description: 'A large urban park in the middle of Manhattan.',
      location: 'Manhattan',
      distance: '2 km from Times Square',
    },
    {
      name: 'Statue of Liberty',
      image: 'https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?auto=format&fit=crop&w=400&q=80',
      description: 'A symbol of freedom and democracy.',
      location: 'Liberty Island',
      distance: '8 km from Manhattan',
    },
  ],
  paris: [
    {
      name: 'Eiffel Tower',
      image: 'https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?auto=format&fit=crop&w=400&q=80',
      description: 'The iconic iron lattice tower in Paris.',
      location: 'Champ de Mars',
      distance: '0 km from Eiffel Tower',
    },
    {
      name: 'Louvre Museum',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80',
      description: 'Home to the Mona Lisa and countless art treasures.',
      location: '1st arrondissement',
      distance: '3 km from Eiffel Tower',
    },
    {
      name: 'Seine River',
      image: 'https://images.unsplash.com/photo-1509439581779-6298f75bf6e5?auto=format&fit=crop&w=400&q=80',
      description: 'A romantic river cruise through the city.',
      location: 'Paris',
      distance: '1 km from Eiffel Tower',
    },
  ],
  tokyo: [
    {
      name: 'Shibuya Crossing',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=400&q=80',
      description: 'The world\'s busiest pedestrian crossing.',
      location: 'Shibuya',
      distance: '0 km from Shibuya',
    },
    {
      name: 'Senso-ji Temple',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80',
      description: 'Tokyo\'s oldest temple, located in Asakusa.',
      location: 'Asakusa',
      distance: '5 km from Shibuya',
    },
    {
      name: 'Tsukiji Market',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=400&q=80',
      description: 'A bustling fish market with fresh sushi.',
      location: 'Chuo',
      distance: '4 km from Shibuya',
    },
  ],
  bali: [
    {
      name: 'Ubud',
      image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?auto=format&fit=crop&w=400&q=80',
      description: 'The cultural heart of Bali with rice terraces and art markets.',
      location: 'Gianyar Regency',
      distance: '0 km from Ubud',
    },
    {
      name: 'Kuta Beach',
      image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?auto=format&fit=crop&w=400&q=80',
      description: 'A popular beach for surfing and sunbathing.',
      location: 'Badung Regency',
      distance: '40 km from Ubud',
    },
    {
      name: 'Mount Batur',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=400&q=80',
      description: 'An active volcano offering stunning sunrise views.',
      location: 'Bangli Regency',
      distance: '50 km from Ubud',
    },
  ],
  dubai: [
    {
      name: 'Burj Khalifa',
      image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=400&q=80',
      description: 'The world\'s tallest building, offering panoramic views of the city.',
      location: 'Downtown Dubai',
      distance: '0 km from Burj Khalifa',
    },
    {
      name: 'Dubai Mall',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=400&q=80',
      description: 'A luxury shopping and entertainment destination.',
      location: 'Downtown Dubai',
      distance: '1 km from Burj Khalifa',
    },
    {
      name: 'Palm Jumeirah',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=400&q=80',
      description: 'An artificial archipelago shaped like a palm tree.',
      location: 'Jumeirah',
      distance: '20 km from Burj Khalifa',
    },
  ],
  london: [
    {
      name: 'Big Ben',
      image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=400&q=80',
      description: 'The iconic clock tower at the Palace of Westminster.',
      location: 'Westminster',
      distance: '0 km from Big Ben',
    },
    {
      name: 'London Eye',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80',
      description: 'A giant Ferris wheel offering views of the Thames River.',
      location: 'South Bank',
      distance: '2 km from Big Ben',
    },
    {
      name: 'Tower Bridge',
      image: 'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=400&q=80',
      description: 'A historic bridge over the River Thames.',
      location: 'Tower Hamlets',
      distance: '4 km from Big Ben',
    },
  ],
};

const DestinationDetails = () => {
  const { destination } = useParams();
  const destinationPlaces = places[destination] || [];

  return (
    <div style={styles.container}>
      <h2>Places in {destination.charAt(0).toUpperCase() + destination.slice(1)}</h2>
      <div style={styles.grid}>
        {destinationPlaces.map((place) => (
          <div key={place.name} style={styles.card}>
            <img src={place.image} alt={place.name} style={styles.image} />
            <h3>{place.name}</h3>
            <p>{place.description}</p>
            {place.location && <p><strong>Location:</strong> {place.location}</p>}
            {place.distance && <p><strong>Distance:</strong> {place.distance}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    textAlign: 'center',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '2rem',
    justifyItems: 'center',
  },
  card: {
    width: '400px',
    height: '400px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    borderRadius: '8px',
    overflow: 'hidden',
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
  },
};

export default DestinationDetails;




