const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
  },
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: [true, 'Doctor ID is required'],
  },
  date: {
    type: String,
    required: [true, 'Appointment date is required'],
    trim: true,
  },
  time: {
    type: String,
    required: [true, 'Appointment time is required'],
    trim: true,
  },
  status: {
    type: String,
    enum: ['booked', 'cancelled'],
    default: 'booked',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Prevent double booking for the same doctor, date, and time when status is 'booked'
appointmentSchema.index(
  { doctorId: 1, date: 1, time: 1 },
  {
    unique: true,
    partialFilterExpression: { status: 'booked' },
  }
);

module.exports = mongoose.model('Appointment', appointmentSchema);
