const express = require('express');
const { getDestinations, getDestinationByName } = require('../controllers/destinationController');
const router = express.Router();

// Get all destinations
router.get('/', getDestinations);

// Get destination by name
router.get('/:name', getDestinationByName);

module.exports = router;
