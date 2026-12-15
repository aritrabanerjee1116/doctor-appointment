const Doctor = require('./models/Doctor');
const User = require('./models/User');

function formatDateOffset(daysOffset) {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  return date.toISOString().split('T')[0];
}

function buildSampleDoctors() {
  const d1 = formatDateOffset(1);
  const d2 = formatDateOffset(2);
  const d3 = formatDateOffset(3);

  return [
    {
      name: 'Dr. Ananya Sharma',
      specialization: 'Cardiologist',
      fees: 800,
      experience: 12,
      bio: 'Senior interventional cardiologist specializing in preventive heart care and echocardiography.',
      availableSlots: [
        { date: d1, time: '09:30 AM' },
        { date: d1, time: '11:00 AM' },
        { date: d1, time: '04:00 PM' },
        { date: d2, time: '10:00 AM' },
        { date: d2, time: '02:30 PM' },
        { date: d3, time: '11:30 AM' },
      ],
    },
    {
      name: 'Dr. Rohan Mehta',
      specialization: 'Dermatologist',
      fees: 600,
      experience: 8,
      bio: 'Clinical dermatologist treating acne, eczema, hair loss, and cosmetic skin procedures.',
      availableSlots: [
        { date: d1, time: '10:00 AM' },
        { date: d1, time: '12:30 PM' },
        { date: d2, time: '09:30 AM' },
        { date: d2, time: '03:00 PM' },
        { date: d3, time: '10:30 AM' },
        { date: d3, time: '04:30 PM' },
      ],
    },
    {
      name: 'Dr. Priya Nair',
      specialization: 'Pediatrician',
      fees: 500,
      experience: 10,
      bio: 'Child specialist focused on newborn care, immunizations, and adolescent wellness.',
      availableSlots: [
        { date: d1, time: '09:00 AM' },
        { date: d1, time: '01:00 PM' },
        { date: d1, time: '05:00 PM' },
        { date: d2, time: '11:00 AM' },
        { date: d2, time: '04:00 PM' },
        { date: d3, time: '09:30 AM' },
      ],
    },
    {
      name: 'Dr. Vikram Patel',
      specialization: 'Orthopedic',
      fees: 900,
      experience: 15,
      bio: 'Orthopedic surgeon specializing in sports injuries, joint pain, and spine rehabilitation.',
      availableSlots: [
        { date: d1, time: '11:30 AM' },
        { date: d1, time: '03:30 PM' },
        { date: d2, time: '10:30 AM' },
        { date: d2, time: '05:00 PM' },
        { date: d3, time: '12:00 PM' },
        { date: d3, time: '03:00 PM' },
      ],
    },
    {
      name: 'Dr. Sneha Kulkarni',
      specialization: 'Neurologist',
      fees: 1000,
      experience: 11,
      bio: 'Consultant neurologist managing migraines, epilepsy, sleep disorders, and stroke recovery.',
      availableSlots: [
        { date: d1, time: '10:30 AM' },
        { date: d1, time: '02:00 PM' },
        { date: d2, time: '09:00 AM' },
        { date: d2, time: '01:30 PM' },
        { date: d3, time: '11:00 AM' },
        { date: d3, time: '05:00 PM' },
      ],
    },
  ];
}

async function seedDatabase() {
  const doctorCount = await Doctor.countDocuments();
  if (doctorCount === 0) {
    await Doctor.insertMany(buildSampleDoctors());
    console.log('Seeded 5 doctors into database.');
  }

  const adminEmail = 'admin@medibook.com';
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await User.create({
      name: 'Clinic Admin',
      email: adminEmail,
      password: 'Admin@123',
      role: 'admin',
      isVerified: true,
    });
    console.log('Seeded default admin account (admin@medibook.com / Admin@123).');
  }
}

module.exports = { seedDatabase };
