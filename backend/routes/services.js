const express = require('express');
const router = express.Router();
const Service = require('../models/Service');

// Read ALL Services
router.get('/', async (req, res) => {
  try {
    const services = await Service.find();
    res.json(services);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// We can add more endpoints if needed, but for now we'll just prepopulate or use dummy data on frontend.

module.exports = router;
