const express = require('express');
const router = express.Router();
const Event = require('./models/event'); // Ensure this path is correct

// GET all events
router.get('/', async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    console.error('❌ Error fetching events:', err);
    res.status(500).json({ message: 'Server error', error: err });
  }
});

// POST create new event
router.post('/', async (req, res) => {
  console.log("📥 Received POST data:", req.body); // Log incoming data

  const { title, category, color, start, end } = req.body;

  // Validate required fields
  if (!title || !start || !end) {
    return res.status(400).json({
      message: '❌ Missing required fields: title, start, or end',
    });
  }

  try {
    const newEvent = new Event({
      title,
      category: category || '',
      color: color || '#000000',
      start: new Date(start),
      end: new Date(end),
    });

    await newEvent.save();
    console.log("✅ Event saved to DB:", newEvent);
    res.status(201).json(newEvent);
  } catch (err) {
    console.error('❌ Error saving event:', err);
    res.status(500).json({ message: 'Server error', error: err });
  }
});

// PUT update existing event
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { title, category, color, start, end } = req.body;

  try {
    const updatedEvent = await Event.findByIdAndUpdate(
      id,
      { title, category, color, start, end },
      { new: true }
    );

    if (!updatedEvent) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.json(updatedEvent);
  } catch (err) {
    console.error('❌ Error updating event:', err);
    res.status(500).json({ message: 'Server error', error: err });
  }
});

// DELETE an event
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const deleted = await Event.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.json({ success: true, message: 'Event deleted' });
  } catch (err) {
    console.error('❌ Error deleting event:', err);
    res.status(500).json({ message: 'Server error', error: err });
  }
});

module.exports = router;
