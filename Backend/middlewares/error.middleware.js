const AppError = require("../utils/AppError");
const logger = require("../config/logger");

/**
 * Handle Mongoose Cast Error (Invalid ObjectId etc.)
 */
const handleCastErrorDB = (err) => {
    const message = `Invalid ${err.path}: ${err.value}.`;
    return new AppError(message, 400);
};

/**
 * Handle MongoDB Duplicate Key Error (E11000)
 * Compatible with modern MongoDB versions
 */
const handleDuplicateFieldsDB = (err) => {
    let value = "";

    // MongoDB 6+ uses keyValue
    if (err.keyValue) {
        value = Object.values(err.keyValue).join(", ");
    } else if (err.message) {
        // Fallback regex extraction
        const match = err.message.match(/(["'])(\\?.)*?\1/);
        value = match ? match[0] : "Duplicate value";
    }

    const message = `Duplicate field value: ${value}. Please use another value!`;
    return new AppError(message, 400);
};

/**
 * Handle Mongoose Validation Errors
 */
const handleValidationErrorDB = (err) => {
    const errors = Object.values(err.errors).map((el) => el.message);
    const message = `Invalid input data. ${errors.join(". ")}`;
    return new AppError(message, 400);
};

/**
 * JWT Errors
 */
const handleJWTError = () =>
    new AppError("Invalid token. Please log in again!", 401);

const handleJWTExpiredError = () =>
    new AppError("Your token has expired! Please log in again.", 401);

/**
 * Development Error Response (Full Details)
 */
const sendErrorDev = (err, res) => {
    res.status(err.statusCode).json({
        success: false,
        status: err.status,
        error: err,
        message: err.message,
        stack: err.stack,
    });
};

/**
 * Production Error Response (Secure)
 */
const sendErrorProd = (err, res) => {
    if (err.isOperational) {
        res.status(err.statusCode).json({
            success: false,
            message: err.message,
        });
    } else {
        // Log full error internally
        logger.error("ERROR 💥", err);

        res.status(500).json({
            success: false,
            message: "Something went very wrong!",
        });
    }
};

module.exports = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || "error";

    if (process.env.NODE_ENV === "development") {
        sendErrorDev(err, res);
    } else {
        let error = Object.create(err);
        Object.assign(error, err);

        error.message = err.message;

        // Handle specific known errors
        if (err.name === "CastError") error = handleCastErrorDB(err);
        if (err.code === 11000) error = handleDuplicateFieldsDB(err);
        if (err.name === "ValidationError") error = handleValidationErrorDB(err);
        if (err.name === "JsonWebTokenError") error = handleJWTError();
        if (err.name === "TokenExpiredError") error = handleJWTExpiredError();

        sendErrorProd(error, res);
    }
};