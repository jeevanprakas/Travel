import React from 'react';

const feedbacks = [
  {
    name: 'Alice Johnson',
    feedback: 'Amazing experience! The destinations were well curated and the booking process was smooth.',
  },
  {
    name: 'Michael Smith',
    feedback: 'Great customer service and beautiful places to visit. Highly recommend!',
  },
  {
    name: 'Sophia Lee',
    feedback: 'The travel packages offered a perfect blend of adventure and relaxation.',
  },
];

const CustomerFeedback = () => {
  return (
    <section style={styles.section}>
      <h2>Customer Feedback</h2>
      <div style={styles.grid}>
        {feedbacks.map((fb, index) => (
          <div key={index} style={styles.card}>
            <p>"{fb.feedback}"</p>
            <h4>- {fb.name}</h4>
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
    backgroundColor: '#f9f9f9',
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
    padding: '1rem',
    backgroundColor: 'white',
    textAlign: 'left',
  },
};

export default CustomerFeedback;
