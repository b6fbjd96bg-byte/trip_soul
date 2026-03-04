const Flight = require('../models/Flight.model');

// Get all flights (with optional search filters)
exports.getFlights = async (req, res) => {
    try {
        const { from, to, date } = req.query;
        let query = {};

        if (from) query.from = { $regex: from, $options: 'i' };
        if (to) query.to = { $regex: to, $options: 'i' };

        // Simple date filter (matches start of day to end of day if provided)
        if (date) {
            const startDate = new Date(date);
            const endDate = new Date(date);
            endDate.setDate(endDate.getDate() + 1);

            query.departureTime = {
                $gte: startDate,
                $lt: endDate
            };
        }

        const flights = await Flight.find(query);
        res.status(200).json({ success: true, count: flights.length, data: flights });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

// Get single flight
exports.getFlightById = async (req, res) => {
    try {
        const flight = await Flight.findById(req.params.id);
        if (!flight) {
            return res.status(404).json({ success: false, message: 'Flight not found' });
        }
        res.status(200).json({ success: true, data: flight });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

// Create a flight (Admin only - placeholder for seeding)
exports.createFlight = async (req, res) => {
    try {
        const flight = await Flight.create(req.body);
        res.status(201).json({ success: true, data: flight });
    } catch (error) {
        res.status(400).json({ success: false, message: 'Creation failed', error: error.message });
    }
};
