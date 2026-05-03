// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Buggie = require('./models/Buggie');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // to parse JSON body

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });

/*
  ROUTES
  ======
  1) POST /api/buggies           -> Admin adds new buggie (from AddBuggieForm)
  2) GET  /api/buggies           -> Frontend fetches all buggies with latest location
  3) POST /api/locations/update  -> ESP32 sends location updates
*/

// 1) Admin: Add a new buggie
app.post('/api/buggies', async (req, res) => {
  try {
    const {
      buggieId,
      name,
      licensePlate,
      driver,
      capacity,
      type,
      status,
      latitude,
      longitude,
    } = req.body;

    if (!buggieId) {
      return res.status(400).json({ success: false, message: 'buggieId is required' });
    }

    const existing = await Buggie.findOne({ buggieId });
    if (existing) {
      return res.status(409).json({ success: false, message: 'buggieId already exists' });
    }

    const buggie = await Buggie.create({
      buggieId,
      name,
      licensePlate,
      driver,
      capacity,
      type,
      status,
      latitude,
      longitude,
      lastUpdate: new Date(),
    });

    return res.json({ success: true, data: buggie });
  } catch (err) {
    console.error('Error in POST /api/buggies:', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
});

// 2) Frontend/Admin/User: Get all buggies with latest location
app.get('/api/buggies', async (req, res) => {
  try {
    const buggies = await Buggie.find().sort({ buggieId: 1 });
    return res.json({ success: true, data: buggies });
  } catch (err) {
    console.error('Error in GET /api/buggies:', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Optional: Get single buggie by id
app.get('/api/buggies/:buggieId', async (req, res) => {
  try {
    const buggie = await Buggie.findOne({ buggieId: req.params.buggieId });
    if (!buggie) {
      return res.status(404).json({ success: false, message: 'Buggie not found' });
    }
    return res.json({ success: true, data: buggie });
  } catch (err) {
    console.error('Error in GET /api/buggies/:buggieId:', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
});

// 3) ESP32: Update location (this is the main live GPS endpoint)
app.post('/api/locations/update', async (req, res) => {
  try {
    const { buggieId, latitude, longitude, speed, status } = req.body;

    if (!buggieId || latitude === undefined || longitude === undefined) {
      return res.status(400).json({
        success: false,
        message: 'buggieId, latitude and longitude are required',
      });
    }

    const updated = await Buggie.findOneAndUpdate(
      { buggieId },
      {
        latitude,
        longitude,
        ...(speed !== undefined && { speed }),
        ...(status && { status }),
        lastUpdate: new Date(),
      },
      {
        new: true,
        upsert: true, // if buggie does not exist, create it
        setDefaultsOnInsert: true,
      }
    );

    return res.json({ success: true, data: updated });
  } catch (err) {
    console.error('Error in POST /api/locations/update:', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Simple health check
app.get('/', (req, res) => {
  res.send('Buggy GPS backend is running 🚀');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`✅ Server listening on port ${PORT}`);
});
