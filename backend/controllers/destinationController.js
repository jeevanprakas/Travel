const Destination = require('../models/Destination');

exports.getDestinations = async (req, res) => {
  try {
    const destinations = await Destination.find();
    res.json(destinations);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.getDestinationByName = async (req, res) => {
  try {
    const destination = await Destination.findOne({ name: req.params.name });
    if (!destination) {
      return res.status(404).json({ msg: 'Destination not found' });
    }
    res.json(destination);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
