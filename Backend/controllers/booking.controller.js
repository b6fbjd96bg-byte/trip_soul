const bookingService = require("../services/booking.service");
const catchAsync = require("../utils/catchAsync");

exports.createBooking = catchAsync(async (req, res, next) => {
    const booking = await bookingService.createBooking(req.body);

    res.status(201).json({
        status: "success",
        data: {
            booking,
        },
    });
});

exports.getAllBookings = catchAsync(async (req, res, next) => {
    const bookings = await bookingService.getAllBookings();

    res.status(200).json({
        status: "success",
        results: bookings.length,
        data: {
            bookings,
        },
    });
});

exports.getBooking = catchAsync(async (req, res, next) => {
    const booking = await bookingService.getBookingById(req.params.id);

    if (!booking) {
        return res.status(404).json({
            status: "fail",
            message: "Booking not found",
        });
    }

    res.status(200).json({
        status: "success",
        data: {
            booking,
        },
    });
});
