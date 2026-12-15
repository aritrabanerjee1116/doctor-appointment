const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema(
  {
    date: {
      type: String,
      required: true,
      trim: true,
    },
    time: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Doctor name is required'],
      trim: true,
    },
    specialization: {
      type: String,
      required: [true, 'Specialization is required'],
      trim: true,
    },
    fees: {
      type: Number,
      required: [true, 'Consultation fees are required'],
      min: 0,
    },
    experience: {
      type: Number,
      default: 5,
    },
    bio: {
      type: String,
      default: '',
    },
    availableSlots: {
      type: [slotSchema],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Doctor', doctorSchema);
