const express = require('express');
const { getBookings, createBooking, updateBooking, deleteBooking, manageBooking } = require('../controllers/bookingController');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, getBookings);

router.post('/', manageBooking);


router.post('/guest', createBooking);


router.post('/auth', auth, createBooking);


router.put('/:id', auth, updateBooking);


router.delete('/:id', auth, deleteBooking);

module.exports = router;
