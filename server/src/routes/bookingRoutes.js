const express = require('express');
const { createBooking, getUserBookings, updateBooking, deleteBooking, getAvailableSlots } = require('../controllers/bookingController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// Route to create a new booking
router.post('/', authenticate, createBooking);

// Route to get all bookings for a user
router.get('/', authenticate, getUserBookings);

// Route to update a booking
router.put('/:id', authenticate, updateBooking);

// Route to delete a booking
router.delete('/:id', authenticate, deleteBooking);

// Route to get available slots
router.get('/available-slots', getAvailableSlots);

module.exports = router;