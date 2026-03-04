const Hotel = require('../models/Hotel.model');

// Get all hotels (with details search)
exports.getHotels = async (req, res) => {
    try {
        const { location } = req.query;
        let query = {};

        if (location) {
            query.location = { $regex: location, $options: 'i' };
        }

        const hotels = await Hotel.find(query);
        res.status(200).json({ success: true, count: hotels.length, data: hotels });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

// Get single hotel
exports.getHotelById = async (req, res) => {
    try {
        const hotel = await Hotel.findById(req.params.id);
        if (!hotel) {
            return res.status(404).json({ success: false, message: 'Hotel not found' });
        }
        res.status(200).json({ success: true, data: hotel });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

// Create a hotel (Admin only)
exports.createHotel = async (req, res) => {
    try {
        const hotel = await Hotel.create(req.body);
        res.status(201).json({ success: true, data: hotel });
    } catch (error) {
        res.status(400).json({ success: false, message: 'Creation failed', error: error.message });
    }
};
