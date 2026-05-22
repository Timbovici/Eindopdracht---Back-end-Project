const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getBookingsService,
  getBookingByIdService,
  createBookingService,
  updateBookingService,
  deleteBookingService
} = require('../services/bookings');

router.get('/', async (req, res) => {
  try {
    const bookings = await getBookingsService(req.query);
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const booking = await getBookingByIdService(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const newBooking = await createBookingService(req.body);
    res.status(201).json(newBooking);
  } catch (error) {
    res.status(400).json({ message: 'Bad request or missing data' });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const updatedBooking = await updateBookingService(req.params.id, req.body);
    res.json(updatedBooking);
  } catch (error) {
    if (error.code === 'P2025') return res.status(404).json({ message: 'Booking not found' });
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await deleteBookingService(req.params.id);
    res.json({ message: 'Booking successfully deleted' });
  } catch (error) {
    if (error.code === 'P2025') return res.status(404).json({ message: 'Booking not found' });
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

module.exports = router;