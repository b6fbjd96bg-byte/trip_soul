const express = require("express");
const bookingController = require("../controllers/booking.controller");
const { protect, restrictTo } = require("../middlewares/auth.middleware");

const router = express.Router();

// Public route to create a booking
router.post("/", bookingController.createBooking);

// Protected routes for admin to view bookings
router.use(protect);
router.use(restrictTo("admin"));

router.get("/", bookingController.getAllBookings);
router.get("/:id", bookingController.getBooking);

module.exports = router;
