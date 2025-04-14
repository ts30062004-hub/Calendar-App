// models/Event.js
const mongoose = require('mongoose');

// Define the event schema
const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String },
  color: { type: String },
  start: { type: Date, required: true },
  end: { type: Date, required: true },
}, {
  timestamps: true,
});

// Create the model
const Event = mongoose.model('Event', eventSchema);

// Export the model
module.exports = Event;
