const Booking = require("../models/Booking.model");

exports.createBooking = async (data) => {
    return await Booking.create(data);
};

exports.getAllBookings = async () => {
    return await Booking.find().sort({ createdAt: -1 });
};

exports.getBookingById = async (id) => {
    return await Booking.findById(id);
};
