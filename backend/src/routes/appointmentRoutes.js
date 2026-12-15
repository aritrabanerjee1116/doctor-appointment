const express = require('express');
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// POST /api/appointments
router.post('/appointments', protect, async (req, res) => {
  try {
    const { doctorId, date, time } = req.body;

    if (!doctorId || !date || !time) {
      return res.status(400).json({ message: 'Doctor, date, and time slot are required.' });
    }

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found.' });
    }

    const slotExists = doctor.availableSlots.some(
      (slot) => slot.date === date && slot.time === time
    );
    if (!slotExists) {
      return res.status(400).json({ message: 'Selected time slot is not available for this doctor.' });
    }

    const existingBooking = await Appointment.findOne({
      doctorId,
      date,
      time,
      status: 'booked',
    });

    if (existingBooking) {
      return res.status(409).json({
        message: 'This time slot is already booked. Please choose another slot.',
      });
    }

    const appointment = await Appointment.create({
      userId: req.user._id,
      doctorId,
      date,
      time,
      status: 'booked',
    });

    const populated = await Appointment.findById(appointment._id).populate(
      'doctorId',
      'name specialization fees'
    );

    return res.status(201).json({
      message: 'Appointment booked successfully!',
      appointment: populated,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'This time slot is already booked. Please choose another slot.',
      });
    }
    console.error('Create appointment error:', error);
    return res.status(500).json({ message: 'Failed to book appointment.' });
  }
});

// GET /api/my-appointments
router.get('/my-appointments', protect, async (req, res) => {
  try {
    const appointments = await Appointment.find({ userId: req.user._id })
      .populate('doctorId', 'name specialization fees')
      .sort({ createdAt: -1 });

    return res.json(appointments);
  } catch (error) {
    console.error('Get my appointments error:', error);
    return res.status(500).json({ message: 'Failed to fetch your appointments.' });
  }
});

// PATCH /api/appointments/:id/cancel
router.patch('/appointments/:id/cancel', protect, async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found.' });
    }

    const isOwner = appointment.userId.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'You are not allowed to cancel this appointment.' });
    }

    if (appointment.status === 'cancelled') {
      return res.status(400).json({ message: 'Appointment is already cancelled.' });
    }

    appointment.status = 'cancelled';
    await appointment.save();

    return res.json({
      message: 'Appointment cancelled successfully.',
      appointment,
    });
  } catch (error) {
    console.error('Cancel appointment error:', error);
    return res.status(500).json({ message: 'Failed to cancel appointment.' });
  }
});

// GET /api/all-appointments (Admin only)
router.get('/all-appointments', protect, adminOnly, async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('userId', 'name email')
      .populate('doctorId', 'name specialization fees')
      .sort({ createdAt: -1 });

    return res.json(appointments);
  } catch (error) {
    console.error('Get all appointments error:', error);
    return res.status(500).json({ message: 'Failed to fetch all appointments.' });
  }
});

module.exports = router;
