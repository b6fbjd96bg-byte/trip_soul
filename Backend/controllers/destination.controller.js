const destinationService = require("../services/destination.service");
const catchAsync = require("../utils/catchAsync");

exports.getAllDestinations = catchAsync(async (req, res, next) => {
    const destinations = await destinationService.getAllDestinations(req.query);
    res.status(200).json({
        success: true,
        count: destinations.length,
        data: destinations,
    });
});

exports.getDestination = catchAsync(async (req, res, next) => {
    const destination = await destinationService.getDestination(req.params.id);
    res.status(200).json({
        success: true,
        data: destination,
    });
});

exports.createDestination = catchAsync(async (req, res, next) => {
    const newDestination = await destinationService.createDestination(req.body);
    res.status(201).json({
        success: true,
        data: newDestination,
    });
});

exports.updateDestination = catchAsync(async (req, res, next) => {
    const updatedDestination = await destinationService.updateDestination(
        req.params.id,
        req.body
    );
    res.status(200).json({
        success: true,
        data: updatedDestination,
    });
});

exports.deleteDestination = catchAsync(async (req, res, next) => {
    await destinationService.deleteDestination(req.params.id);
    res.status(204).json({
        success: true,
        data: null,
    });
});
