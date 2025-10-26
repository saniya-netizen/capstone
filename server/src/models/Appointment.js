const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  date: { type: String, required: true }, // ISO date string (YYYY-MM-DD)
  time: { type: String, required: true }, // e.g. "10:00"
  status: { 
    type: String, 
    enum: ['Available', 'Pending', 'Approved', 'Rejected', 'Cancelled'], 
    default: 'Available' 
  },
  notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);
