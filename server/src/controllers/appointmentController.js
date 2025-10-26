const Appointment = require('../models/Appointment');

// Admin: create an available slot
exports.createSlot = async (req, res) => {
  try {
    const { date, time, notes } = req.body;
    const exists = await Appointment.findOne({ date, time });
    if (exists) return res.status(400).json({ message: 'Slot already exists' });

    const slot = new Appointment({ date, time, notes, status: 'Available' });
    await slot.save();
    res.json(slot);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// Public: list available slots
exports.getSlots = async (req, res) => {
  try {
    const slots = await Appointment.find({ status: 'Available' }).sort({ date: 1, time: 1 });
    res.json(slots);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// User books a slot (becomes Pending)
exports.bookSlot = async (req, res) => {
  try {
    const { slotId } = req.params;
    const slot = await Appointment.findById(slotId);
    if (!slot) return res.status(404).json({ message: 'Slot not found' });
    if (slot.status !== 'Available') return res.status(400).json({ message: 'Slot not available' });

    slot.user = req.user._id;
    slot.status = 'Pending';
    await slot.save();
    res.json(slot);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// Get appointments: admin => all, user => own
exports.getAppointments = async (req, res) => {
  try {
    if (req.user.role === 'admin') {
      const appts = await Appointment.find().populate('user', 'name email role').sort({ date: 1, time: 1 });
      return res.json(appts);
    }
    const appts = await Appointment.find({ user: req.user._id }).sort({ date: 1, time: 1 });
    res.json(appts);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// Admin approves/rejects an appointment
exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // 'Approved' or 'Rejected'
    const appt = await Appointment.findById(id);
    if (!appt) return res.status(404).json({ message: 'Appointment not found' });

    appt.status = status;
    await appt.save();
    res.json(appt);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// User cancels own appointment
exports.cancelAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const appt = await Appointment.findById(id);
    if (!appt) return res.status(404).json({ message: 'Appointment not found' });

    // Only owner or admin can cancel/delete
    if (req.user.role !== 'admin' && (!appt.user || appt.user.toString() !== req.user._id.toString())) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Option: convert back to Available if admin wants to free slot, otherwise delete
    if (req.user.role === 'admin') {
      await Appointment.findByIdAndDelete(id);
      return res.json({ message: 'Appointment removed' });
    }

    appt.status = 'Cancelled';
    await appt.save();
    res.json(appt);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};
