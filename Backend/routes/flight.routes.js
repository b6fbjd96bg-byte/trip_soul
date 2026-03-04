const express = require('express');
const router = express.Router();
const { getFlights, getFlightById, createFlight } = require('../controllers/flight.controller');

router.get('/', getFlights);
router.get('/:id', getFlightById);
// router.post('/', createFlight); // Enable if you need to post via API, otherwise use seed script

module.exports = router;
