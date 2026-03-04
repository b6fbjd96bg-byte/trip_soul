const express = require("express");
const destinationController = require("../controllers/destination.controller");
const { protect, restrictTo } = require("../middlewares/auth.middleware");

const { checkCache } = require("../middlewares/cache.middleware");

const router = express.Router();

router
    .route("/")
    .get(checkCache(10 * 60 * 1000), destinationController.getAllDestinations)
    .post(protect, restrictTo("admin"), destinationController.createDestination);

router
    .route("/:id")
    .get(destinationController.getDestination)
    .patch(protect, restrictTo("admin"), destinationController.updateDestination)
    .delete(protect, restrictTo("admin"), destinationController.deleteDestination);

module.exports = router;
