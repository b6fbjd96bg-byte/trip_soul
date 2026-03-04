const APIFeatures = require("../utils/apiFeatures");
const Package = require("../models/Package.model");
const AppError = require("../utils/AppError");

/* ======================================
   GET ALL PACKAGES (WITH API FEATURES)
====================================== */
exports.getAllPackages = async (queryString) => {
  const features = new APIFeatures(Package.find().lean(), queryString)
    .filter()
    .sort()
    .limitFields()
    .paginate();

  return await features.query;
};

/* ======================================
   GET SINGLE PACKAGE (BY ALIAS)
====================================== */
exports.getPackage = async (alias) => {
  const pkg = await Package.findOne({
    alias: alias.toLowerCase(),
  }).lean();

  if (!pkg) {
    throw new AppError("No package found with that alias", 404);
  }

  return pkg;
};

/* ======================================
   CREATE PACKAGE
====================================== */
exports.createPackage = async (data) => {
  return await Package.create(data);
};

/* ======================================
   UPDATE PACKAGE
====================================== */
exports.updatePackage = async (alias, data) => {
  const pkg = await Package.findOneAndUpdate(
    { alias: alias.toLowerCase() },
    data,
    {
      new: true,
      runValidators: true,
    }
  ).lean();

  if (!pkg) {
    throw new AppError("No package found with that alias", 404);
  }

  return pkg;
};

/* ======================================
   DELETE PACKAGE
====================================== */
exports.deletePackage = async (alias) => {
  const pkg = await Package.findOneAndDelete({
    alias: alias.toLowerCase(),
  });

  if (!pkg) {
    throw new AppError("No package found with that alias", 404);
  }

  return pkg;
};

/* =====================================================
   GET PACKAGES BY DESTINATION ALIAS
===================================================== */
exports.getPackagesByDestination = async (destinationAlias) => {
  if (!destinationAlias) return [];

  const packages = await Package.find({
    destinationAlias: destinationAlias.toLowerCase(),
  })
    .sort({ createdAt: -1 })
    .lean();

  return packages || [];
};

/* =====================================================
   🔥 NEW: GET RELATED PACKAGES
   Used in TripDetails page
===================================================== */
exports.getRelatedPackages = async (
  destinationAlias,
  currentAlias
) => {
  if (!destinationAlias || !currentAlias) return [];

  const related = await Package.find({
    destinationAlias: destinationAlias.toLowerCase(),
    alias: { $ne: currentAlias.toLowerCase() },
  })
    .sort({ rating: -1 }) // show top rated first
    .limit(3)
    .lean();

  return related || [];
};