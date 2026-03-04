const APIFeatures = require("../utils/apiFeatures");
const Destination = require("../models/Destination.model");
const AppError = require("../utils/AppError");

exports.getAllDestinations = async (queryString) => {
    // Execute query with features
    const features = new APIFeatures(Destination.find().lean(), queryString)
        .filter()
        .sort()
        .limitFields()
        .paginate();

    return await features.query;
};

exports.getDestination = async (alias) => {
    const destination = await Destination.findOne({ alias }).lean();
    if (!destination) {
        throw new AppError("No destination found with that ID", 404);
    }
    return destination;
};

exports.createDestination = async (data) => {
    return await Destination.create(data);
};

exports.updateDestination = async (alias, data) => {
    // cannot use .lean() here easily if validators are needed or if we want the doc back
    // but .lean() on findOneAndUpdate returns the POJO, which is fine
    const destination = await Destination.findOneAndUpdate({ alias }, data, {
        new: true,
        runValidators: true,
    }).lean();

    if (!destination) {
        throw new AppError("No destination found with that ID", 404);
    }
    return destination;
};

exports.deleteDestination = async (alias) => {
    const destination = await Destination.findOneAndDelete({ alias });
    if (!destination) {
        throw new AppError("No destination found with that ID", 404);
    }
    return destination;
};
