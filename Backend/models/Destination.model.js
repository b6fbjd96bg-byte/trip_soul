const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
    name: { type: String, required: true },
    rating: { type: Number, required: true },
    tripType: { type: String },
    comment: { type: String },
    userImage: { type: String },
}, { _id: false });

const destinationSchema = new mongoose.Schema(
    {
        // unique id for frontend routing, e.g. "goa", "maldives"
        alias: { type: String, required: true, unique: true, index: true },

        name: { type: String, required: true },
        tagline: { type: String },
        overview: { type: String },
        whyVisit: { type: String },

        destinationHighlights: [{ type: String }],

        bestTime: { type: String },
        duration: { type: String },
        startingPrice: { type: String },

        bestFor: [{ type: String }],

        heroImage: { type: String },

        gallery: [{ type: String }],

        topAttractions: [
            {
                name: { type: String },
                desc: { type: String },
                icon: { type: String },
                _id: false
            }
        ],

        experiences: [
            {
                title: { type: String },
                desc: { type: String },
                icon: { type: String },
                _id: false
            }
        ],

        vibeTags: [{ type: String }],

        rating: { type: Number, default: 4.5 },
        reviewCount: { type: Number, default: 0 },

        reviews: [reviewSchema],

        travelerMoments: [
            {
                image: { type: String },
                caption: { type: String },
                _id: false
            }
        ],

        badges: [{ type: String }],
    },
    {
        timestamps: true,
        toJSON: {
            virtuals: true,
            transform: function (doc, ret) {
                ret.id = ret.alias; // Match frontend ID usage
                delete ret._id;
                delete ret.__v;
                delete ret.alias;
            },
        },
        toObject: { virtuals: true }
    }
);

module.exports = mongoose.model("Destination", destinationSchema);
