const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
    {
        tripTitle: {
            type: String,
            required: [true, "Trip title is required"],
        },
        tripId: {
            type: String, // Storing as string optionally if it's an alias or ID
        },
        name: {
            type: String,
            required: [true, "Name is required"],
        },
        email: {
            type: String,
            required: [true, "Email is required"],
        },
        phone: {
            type: String,
            required: [true, "Phone number is required"],
        },
        address: {
            type: String,
        },
        city: {
            type: String,
        },
        travelDate: {
            type: Date,
            required: [true, "Travel date is required"],
        },
        travelers: {
            type: Number,
            required: [true, "Number of travelers is required"],
            min: 1,
        },
        totalPrice: {
            type: Number,
        },
        message: {
            type: String,
        },
        status: {
            type: String,
            enum: ["pending", "confirmed", "cancelled"],
            default: "pending",
        },
        paymentStatus: {
            type: String,
            enum: ["pending", "paid", "failed"],
            default: "pending",
        },
        type: {
            type: String,
            enum: ["standard", "custom", "flight", "hotel"], // 'standard' for package booking, 'custom' for inquiry form
            default: "standard"
        }
    },
    {
        timestamps: true,
    }
);

const Booking = mongoose.model("Booking", bookingSchema);

module.exports = Booking;
