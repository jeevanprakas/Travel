const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  places: [{
    name: String,
    image: String,
    description: String,
    location: String,
    distance: String,
  }],
});

module.exports = mongoose.model('Destination', destinationSchema);
