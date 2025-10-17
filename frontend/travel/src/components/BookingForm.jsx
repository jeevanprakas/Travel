import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const BookingForm = () => {
  const { destination } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    people: 1,
    message: '',
    transportMode: 'bus',
    paymentMethod: 'cash',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_BASE = 'http://localhost:5002/api/bookings'; 

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const token = localStorage.getItem('token');

    try {
      const bookingData = { action: 'create', destination, ...formData };

      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      await axios.post(API_BASE, bookingData, { headers });

      alert('Booking submitted successfully!');
      navigate('/');
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.msg ||
        err.message ||
        'Booking failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>
        Book Your Trip to {destination.charAt(0).toUpperCase() + destination.slice(1)}
      </h2>

      {error && <div style={styles.error}>{error}</div>}

      <form onSubmit={handleSubmit} style={styles.form}>
        {/* Name */}
        <div className="input-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="input"
          />
        </div>

        {/* Email */}
        <div className="input-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="input"
          />
        </div>

        {/* Phone */}
        <div className="input-group">
          <label>Phone:</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="input"
          />
        </div>

        {/* Travel Date */}
        <div className="input-group">
          <label>Travel Date:</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="input"
          />
        </div>

        {/* Number of People */}
        <div className="input-group">
          <label>Number of People:</label>
          <input
            type="number"
            name="people"
            value={formData.people}
            onChange={handleChange}
            min="1"
            required
            className="input"
          />
        </div>

        {/* Transport Mode */}
        <div className="input-group">
          <label>Transport Mode:</label>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
            {['bus', 'flight', 'train', 'car', 'other'].map((mode) => (
              <label
                key={mode}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.5rem 1rem',
                  border: formData.transportMode === mode ? '2px solid #28a745' : '2px solid #ddd',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  backgroundColor: formData.transportMode === mode ? '#e8f5e8' : '#fff',
                  transition: 'all 0.2s',
                }}
              >
                <input
                  type="radio"
                  name="transportMode"
                  value={mode}
                  checked={formData.transportMode === mode}
                  onChange={handleChange}
                  style={{ marginRight: '0.5rem' }}
                />
                <span>{mode.charAt(0).toUpperCase() + mode.slice(1)}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Payment Method */}
        <div className="input-group">
          <label>Payment Method:</label>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
            {['cash', 'upi'].map((method) => (
              <label
                key={method}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.5rem 1rem',
                  border: formData.paymentMethod === method ? '2px solid #28a745' : '2px solid #ddd',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  backgroundColor: formData.paymentMethod === method ? '#e8f5e8' : '#fff',
                  transition: 'all 0.2s',
                }}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method}
                  checked={formData.paymentMethod === method}
                  onChange={handleChange}
                  style={{ marginRight: '0.5rem' }}
                />
                <span>{method.toUpperCase()}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Message */}
        <div className="input-group">
          <label>Message:</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="input"
            style={{ height: '100px' }}
          />
        </div>

        <button type="submit" className="button" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Booking'}
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: { padding: '2rem', maxWidth: '600px', margin: '0 auto', backgroundColor: '#f9f9f9', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
  title: { textAlign: 'center', color: '#333', marginBottom: '1.5rem', fontSize: '1.8rem' },
  guestBookingContainer: { marginBottom: '1rem', textAlign: 'center' },
  guestBookingLabel: { fontSize: '0.9rem', color: '#666', cursor: 'pointer' },
  checkbox: { marginRight: '0.5rem' },
  error: { backgroundColor: '#f8d7da', color: '#721c24', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem', border: '1px solid #f5c6cb' },
  form: { display: 'flex', flexDirection: 'column' },
};

export default BookingForm;
