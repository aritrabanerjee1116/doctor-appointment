const express = require('express');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');

const router = express.Router();

// GET /api/doctors?search=...&specialization=...
router.get('/doctors', async (req, res) => {
  try {
    const { search, specialization } = req.query;
    const filter = {};

    if (specialization && specialization !== 'All') {
      filter.specialization = { $regex: new RegExp(`^${specialization.trim()}$`, 'i') };
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ name: regex }, { specialization: regex }];
    }

    const doctors = await Doctor.find(filter).sort({ name: 1 }).lean();

    const bookedAppointments = await Appointment.find({
      status: 'booked',
      doctorId: { $in: doctors.map((d) => d._id) },
    })
      .select('doctorId date time')
      .lean();

    const bookedMap = new Map();
    for (const appt of bookedAppointments) {
      const key = appt.doctorId.toString();
      if (!bookedMap.has(key)) bookedMap.set(key, []);
      bookedMap.get(key).push({ date: appt.date, time: appt.time });
    }

    const enrichedDoctors = doctors.map((doc) => ({
      ...doc,
      bookedSlots: bookedMap.get(doc._id.toString()) || [],
    }));

    return res.json(enrichedDoctors);
  } catch (error) {
    console.error('Get doctors error:', error);
    return res.status(500).json({ message: 'Failed to fetch doctors.' });
  }
});

// GET /api/doctors/:id
router.get('/doctors/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).lean();
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found.' });
    }

    const bookedAppointments = await Appointment.find({
      doctorId: doctor._id,
      status: 'booked',
    })
      .select('date time')
      .lean();

    return res.json({
      ...doctor,
      bookedSlots: bookedAppointments.map((a) => ({ date: a.date, time: a.time })),
    });
  } catch (error) {
    console.error('Get doctor by id error:', error);
    return res.status(500).json({ message: 'Failed to fetch doctor details.' });
  }
});

module.exports = router;
