import React from 'react';

const Contact = () => {
  return (
    <section id="contact" style={styles.section}>
      <h2>Contact Us</h2>
      <p>Get in touch with us for any inquiries or support.</p>
      <div style={styles.contactInfo}>
        <p><strong>Email:</strong> AVR@travel.com</p>
        <p><strong>Phone:</strong> 9550156735</p>
        <p><strong>Address:</strong> 123 Adventure  Nellore City, EC 12345</p>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '2rem',
    textAlign: 'center',
  },
  contactInfo: {
    marginTop: '1rem',
  },
};

export default Contact;
