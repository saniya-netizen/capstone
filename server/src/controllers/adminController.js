const Booking = require('../models/Booking');
const User = require('../models/User');

// Get all appointments
exports.getAllAppointments = async (req, res) => {
    try {
        const appointments = await Booking.find().populate('userId', 'name email');
        res.status(200).json(appointments);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching appointments', error });
    }
};

// Manage time slots
exports.manageTimeSlots = async (req, res) => {
    const { date, timeSlots } = req.body;
    // Logic to manage time slots (e.g., add, remove, update)
    // This is a placeholder for actual implementation
    res.status(200).json({ message: 'Time slots managed successfully' });
};