  const Booking = require('../models/Booking');

exports.getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).sort({ date: -1 });
    res.json(bookings);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.createBooking = async (req, res) => {
  const { destination, name, email, phone, date, people, message, transportMode, paymentMethod } = req.body;
  try {
    const bookingData = {
      destination,
      name,
      email,
      phone,
      date,
      people,
      message,
      transportMode: transportMode || 'bus',
      paymentMethod: paymentMethod || 'cash',
      bookingType: req.user ? 'authenticated' : 'guest',
    };

    // Only add user if authenticated
    if (req.user) {
      bookingData.user = req.user.id;
    }

    const newBooking = new Booking(bookingData);
    const booking = await newBooking.save();
    res.json(booking);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.updateBooking = async (req, res) => {
  const { destination, name, email, phone, date, people, message, status, paymentMethod } = req.body;
  try {
    let booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ msg: 'Booking not found' });
    }
    if (booking.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }
    booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { $set: { destination, name, email, phone, date, people, message, status, paymentMethod } },
      { new: true }
    );
    res.json(booking);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.deleteBooking = async (req, res) => {
  try {
    let booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ msg: 'Booking not found' });
    }
    if (booking.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }
    await Booking.findByIdAndRemove(req.params.id);
    res.json({ msg: 'Booking removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.manageBooking = async (req, res) => {
  const { action, bookingId, ...bookingData } = req.body;

  if (action === 'create') {
    const { destination, name, email, phone, date, people, message, transportMode, paymentMethod } = bookingData;
    try {
      const data = {
        destination,
        name,
        email,
        phone,
        date,
        people,
        message,
        transportMode: transportMode || 'bus',
        paymentMethod: paymentMethod || 'cash',
        bookingType: req.user ? 'authenticated' : 'guest',
      };

      if (req.user) {
        data.user = req.user.id;
      }

      const newBooking = new Booking(data);
      const booking = await newBooking.save();
      res.json(booking);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  } else if (action === 'cancel') {
    if (!req.user) {
      return res.status(401).json({ msg: 'Authentication required for cancellation' });
    }
    if (!bookingId) {
      return res.status(400).json({ msg: 'Booking ID required for cancellation' });
    }
    try {
      let booking = await Booking.findById(bookingId);
      if (!booking) {
        return res.status(404).json({ msg: 'Booking not found' });
      }
      if (booking.user.toString() !== req.user.id) {
        return res.status(401).json({ msg: 'Not authorized' });
      }
      await Booking.findByIdAndRemove(bookingId);
      res.json({ msg: 'Booking cancelled successfully' });
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  } else {
    res.status(400).json({ msg: 'Invalid action' });
  }
};
