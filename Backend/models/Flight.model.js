const mongoose = require('mongoose');

const flightSchema = new mongoose.Schema({
    airline: {
        type: String,
        required: true,
        trim: true
    },
    flightNumber: {
        type: String,
        required: true,
        unique: true
    },
    from: {
        type: String,
        required: true,
        index: true // Indexed for search
    },
    to: {
        type: String,
        required: true,
        index: true // Indexed for search
    },
    departureTime: {
        type: Date,
        required: true
    },
    arrivalTime: {
        type: Date,
        required: true
    },
    duration: {
        type: String, // e.g., "2h 30m"
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    stops: {
        type: Number,
        default: 0 // 0 = Non-stop
    },
    class: {
        type: String,
        enum: ['Economy', 'Business', 'First'],
        default: 'Economy'
    },
    logo: {
        type: String, // URL to airline logo
        default: ''
    }
}, { timestamps: true });

module.exports = mongoose.model('Flight', flightSchema);
