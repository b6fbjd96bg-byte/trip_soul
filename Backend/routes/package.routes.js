const express = require("express");
const packageController = require("../controllers/package.controller");
const { protect, restrictTo } = require("../middlewares/auth.middleware");

const router = express.Router();

/* =========================================
   🔥 GET PACKAGES BY DESTINATION ALIAS
   Example: /api/packages/by-destination/goa
========================================= */
router.get(
  "/by-destination/:destinationAlias",
  packageController.getPackagesByDestination
);

/* =========================================
   🔥 GET RELATED PACKAGES
   Example:
   /api/packages/related/goa/goa-luxury-trip
   MUST BE ABOVE /:id ROUTE
========================================= */
router.get(
  "/related/:destinationAlias/:currentAlias",
  packageController.getRelatedPackages
);

/* =========================================
   GET ALL PACKAGES
========================================= */
router
  .route("/")
  .get(packageController.getAllPackages)
  .post(protect, restrictTo("admin"), packageController.createPackage);

/* =========================================
   GENERIC ROUTE (MUST BE LAST)
========================================= */
router
  .route("/:id")
  .get(packageController.getPackage)
  .patch(protect, restrictTo("admin"), packageController.updatePackage)
  .delete(protect, restrictTo("admin"), packageController.deletePackage);

module.exports = router;