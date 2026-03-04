const express = require('express');
const router = express.Router();
const { getHotels, getHotelById, createHotel } = require('../controllers/hotel.controller');

router.get('/', getHotels);
router.get('/:id', getHotelById);
// router.post('/', createHotel);

module.exports = router;
