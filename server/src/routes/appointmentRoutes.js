const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const appointmentController = require('../controllers/appointmentController');

// Public: view available slots
router.get('/slots', appointmentController.getSlots);

// Admin: create slot
router.post('/slots', auth, adminOnly, appointmentController.createSlot);

// Protected: book a slot
router.post('/book/:slotId', auth, appointmentController.bookSlot);

// Get appointments (user or admin)
router.get('/', auth, appointmentController.getAppointments);

// Update status (admin)
router.put('/:id/status', auth, adminOnly, appointmentController.updateStatus);

// Cancel or delete appointment
router.delete('/:id', auth, appointmentController.cancelAppointment);

module.exports = router;
