const packageService = require("../services/package.service");
const catchAsync = require("../utils/catchAsync");

/* ================================
   GET ALL PACKAGES
================================ */
exports.getAllPackages = catchAsync(async (req, res, next) => {
  const packages = await packageService.getAllPackages(req.query);

  res.status(200).json({
    success: true,
    count: packages.length,
    data: packages,
  });
});

/* ================================
   GET SINGLE PACKAGE (BY ALIAS)
================================ */
exports.getPackage = catchAsync(async (req, res, next) => {
  const pkg = await packageService.getPackage(req.params.id);

  res.status(200).json({
    success: true,
    data: pkg,
  });
});

/* ================================
   CREATE PACKAGE
================================ */
exports.createPackage = catchAsync(async (req, res, next) => {
  const newPackage = await packageService.createPackage(req.body);

  res.status(201).json({
    success: true,
    data: newPackage,
  });
});

/* ================================
   UPDATE PACKAGE
================================ */
exports.updatePackage = catchAsync(async (req, res, next) => {
  const updatedPackage = await packageService.updatePackage(
    req.params.id,
    req.body
  );

  res.status(200).json({
    success: true,
    data: updatedPackage,
  });
});

/* ================================
   DELETE PACKAGE
================================ */
exports.deletePackage = catchAsync(async (req, res, next) => {
  await packageService.deletePackage(req.params.id);

  res.status(204).json({
    success: true,
    data: null,
  });
});

/* ================================================
   GET PACKAGES BY DESTINATION ALIAS
   Example: /api/packages/by-destination/goa
================================================ */
exports.getPackagesByDestination = catchAsync(async (req, res, next) => {
  const { destinationAlias } = req.params;

  const packages =
    await packageService.getPackagesByDestination(destinationAlias);

  res.status(200).json({
    success: true,
    count: packages.length,
    data: packages,
  });
});

/* ================================================
   NEW: GET RELATED PACKAGES
   Example:
   /api/packages/related/goa/goa-luxury-trip
================================================ */
exports.getRelatedPackages = catchAsync(async (req, res, next) => {
  const { destinationAlias, currentAlias } = req.params;

  const related = await packageService.getRelatedPackages(
    destinationAlias,
    currentAlias
  );

  res.status(200).json({
    success: true,
    count: related.length,
    data: related,
  });
});