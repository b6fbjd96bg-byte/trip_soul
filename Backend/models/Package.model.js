const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema(
  {
    name: { type: String },
    rating: { type: Number },
    img: { type: String },
    text: { type: String },
  },
  { _id: false }
);

const itinerarySchema = new mongoose.Schema(
  {
    day: { type: String },
    title: { type: String },
    desc: { type: String },
    points: [{ type: String }],
  },
  { _id: false }
);

const packageSchema = new mongoose.Schema(
  {
    alias: {
      type: String,
      required: true,
      unique: true,
      index: true,
      lowercase: true,
    },

    /* 🔥 IMPORTANT FIELD */
    destinationAlias: {
      type: String,
      required: true,
      index: true,
      lowercase: true,
    },

    title: { type: String, required: true },
    location: { type: String, required: true },
    duration: { type: String },

    rating: { type: Number, default: 0 },
    reviews: { type: Number, default: 0 },

    price: { type: String },
    oldPrice: { type: String },

    heroImg: { type: String },
    description: { type: String },

    highlights: [{ type: String }],
    itinerary: [itinerarySchema],
    inclusions: [{ type: String }],
    exclusions: [{ type: String }],
    testimonials: [testimonialSchema],
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: function (doc, ret) {
        ret.id = ret.alias;
        delete ret._id;
        delete ret.__v;
      },
    },
  }
);

module.exports = mongoose.model("Package", packageSchema);