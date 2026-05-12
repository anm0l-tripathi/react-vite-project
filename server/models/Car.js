import mongoose from "mongoose";

const { ObjectId } = mongoose.Schema.Types;

// 📍 Location Schema
const locationSchema = new mongoose.Schema(
  {
    area: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
     lat: { type: Number, default: null },
    lng: { type: Number, default: null },
  },
  { _id: false }
);

// 🚗 Car Schema
const carSchema = new mongoose.Schema(
  {
    owner: { type: ObjectId, ref: "User", required: true },

    brand: { type: String, required: true, trim: true },
    model: { type: String, required: true, trim: true },

    image: { type: String, required: true },

    year: { type: Number, required: true },

    category: { type: String, required: true },

    seating_capacity: { type: Number, required: true },

    fuel_type: { type: String, required: true },

    transmission: { type: String, required: true },

    pricePerDay: { type: Number, required: true },

    location: {
      type: locationSchema,
      required: [true, "Location is required"],
    },

    description: { type: String, required: true },

 isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Car = mongoose.models.Car || mongoose.model("Car", carSchema)

export default Car