require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const { seedDatabase } = require('./seed');
const Appointment = require('./models/Appointment');

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectDB();
    await Appointment.syncIndexes();
    await seedDatabase();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
