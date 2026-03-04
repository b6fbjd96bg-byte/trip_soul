const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    location: {
        type: String,
        required: true,
        index: true
    },
    address: {
        type: String,
        required: true
    },
    pricePerNight: {
        type: Number,
        required: true
    },
    rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },
    amenities: [{
        type: String // e.g., "WiFi", "Pool", "Breakfast"
    }],
    images: [{
        type: String // URLs
    }],
    description: {
        type: String,
        required: true
    },
    rooms: [{
        type: {
            type: String, // e.g. "Deluxe", "Suite"
            required: true
        },
        price: {
            type: Number,
            required: true
        },
        available: {
            type: Boolean,
            default: true
        }
    }]
}, { timestamps: true });

module.exports = mongoose.model('Hotel', hotelSchema);
