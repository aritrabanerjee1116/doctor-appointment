const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const dns = require("dns");
dns.setDefaultResultOrder("ipv4first");           // prefer IPv4 — fixes SRV timeouts on Windows
dns.setServers(["1.1.1.1", "8.8.8.8", "9.9.9.9", "8.8.4.4"]); // Cloudflare, Google, Quad9


const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api', authRoutes);
app.use('/api', doctorRoutes);
app.use('/api', appointmentRoutes);

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ message: 'Internal server error.' });
});

module.exports = app;
