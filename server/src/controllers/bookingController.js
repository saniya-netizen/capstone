const Booking = require('../models/Booking');

exports.createBooking = async (req, res) => {
    const { userId, date, time } = req.body;

    try {
        const newBooking = new Booking({ userId, date, time, status: 'confirmed' });
        await newBooking.save();
        res.status(201).json({ message: 'Booking created successfully', booking: newBooking });
    } catch (error) {
        res.status(500).json({ message: 'Error creating booking', error });
    }
};

exports.getUserBookings = async (req, res) => {
    const userId = req.user.id;

    try {
        const bookings = await Booking.find({ userId });
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching bookings', error });
    }
};

exports.updateBooking = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        const booking = await Booking.findByIdAndUpdate(id, updates, { new: true });
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        res.json({ message: 'Booking updated successfully', booking });
    } catch (error) {
        res.status(500).json({ message: 'Error updating booking', error });
    }
};

exports.deleteBooking = async (req, res) => {
    try {
        const { id } = req.params;
        const booking = await Booking.findByIdAndDelete(id);
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        res.json({ message: 'Booking deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting booking', error });
    }
};

exports.getAvailableSlots = async (req, res) => {
    const { date } = req.query;

    try {
        const bookedSlots = await Booking.find({ date });
        // Generate sample slots (9 AM to 5 PM)
        const allSlots = [];
        for (let i = 9; i <= 17; i++) {
            allSlots.push(`${i.toString().padStart(2, '0')}:00`);
        }
        const availableSlots = allSlots.filter(slot => !bookedSlots.some(booking => booking.time === slot));
        res.status(200).json(availableSlots);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching available slots', error });
    }
};

exports.cancelBooking = async (req, res) => {
    const { bookingId } = req.params;

    try {
        await Booking.findByIdAndDelete(bookingId);
        res.status(200).json({ message: 'Booking canceled successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error canceling booking', error });
    }
};