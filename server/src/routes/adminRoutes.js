const express = require('express');
const { 
    getAllAppointments, 
    manageTimeSlots 
} = require('../controllers/adminController');
const { auth, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.get('/appointments', auth, adminOnly, getAllAppointments);
router.post('/time-slots', auth, adminOnly, manageTimeSlots);

module.exports = router;