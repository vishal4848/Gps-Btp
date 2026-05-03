// models/Buggie.js
const mongoose = require('mongoose');

const BuggieSchema = new mongoose.Schema(
  {
    buggieId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: String,
    licensePlate: String,
    driver: String,
    capacity: String,
    type: {
      type: String,
      default: 'electric', // electric / diesel / gas
    },
    status: {
      type: String,
      default: 'active', // active / maintenance / inactive
    },
    latitude: {
      type: Number,
      default: null,
    },
    longitude: {
      type: Number,
      default: null,
    },
    speed: {
      type: Number,
      default: 0,
    },
    lastUpdate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Buggie', BuggieSchema);
