const express = require("express");
const helmet = require("helmet");
const xss = require("xss-clean");
const mongoSanitize = require("express-mongo-sanitize");
const rateLimit = require("express-rate-limit");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const compression = require("compression");
const hpp = require("hpp");
const logger = require("./config/logger");

const AppError = require("./utils/AppError");
const globalErrorHandler = require("./middlewares/error.middleware");

// Routers
const authRouter = require("./routes/auth.routes");
const destinationRouter = require("./routes/destination.routes");
const packageRouter = require("./routes/package.routes");
const bookingRouter = require("./routes/booking.routes");
const flightRouter = require("./routes/flight.routes");
const hotelRouter = require("./routes/hotel.routes");

const app = express();

/* =========================================
   1️⃣ SECURITY & GLOBAL MIDDLEWARE
========================================= */

app.disable("x-powered-by");
app.use(helmet());

// Logging
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
} else {
  app.use(
    morgan("combined", {
      stream: {
        write: (message) => logger.info(message.trim()),
      },
    })
  );
}

// CORS
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "X-Requested-With",
    ],
  })
);

// Rate Limiting
const limiter = rateLimit({
  max: 300,
  windowMs: 15 * 60 * 1000,
  message: "Too many requests from this IP, please try again later!",
  standardHeaders: true,
  legacyHeaders: false,
});
app.use("/api", limiter);

// Body parser
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());

// Security Sanitizers
app.use(mongoSanitize());
app.use(xss());
app.use(hpp());

// Compression
app.use(compression());

/* =========================================
   2️⃣ ROUTES
========================================= */

app.use("/api/auth", authRouter);
app.use("/api/destinations", destinationRouter);
app.use("/api/packages", packageRouter); // 🔥 includes related route
app.use("/api/bookings", bookingRouter);
app.use("/api/flights", flightRouter);
app.use("/api/hotels", hotelRouter);

/* =========================================
   3️⃣ HANDLE UNDEFINED ROUTES
========================================= */

app.all("*", (req, res, next) => {
  next(
    new AppError(`Can't find ${req.originalUrl} on this server!`, 404)
  );
});

/* =========================================
   4️⃣ GLOBAL ERROR HANDLER
========================================= */

app.use(globalErrorHandler);

module.exports = app;