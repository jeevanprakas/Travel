const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false, 
  },
  destination: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  people: {
    type: Number,
    required: true,
  },
  message: {
    type: String,
  },
  transportMode: {
    type: String,
    enum: ['bus', 'flight', 'train', 'car', 'other'],
    default: 'bus',
  },
  paymentMethod: {
    type: String,
    enum: ['upi', 'cash'],
    default: 'cash',
  },
  bookingType: {
    type: String,
    enum: ['guest', 'authenticated'],
    default: 'guest',
  },
  status: {
    type: String,
    default: 'pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Booking', bookingSchema);
