import Car from "../models/Car.js";

// 🚗 Add Car Controller
export const addCar = async (req, res) => {
  try {
    const carData = JSON.parse(req.body.carData);
    const image = req.file?.path || req.file?.filename;

    const {
      brand,
      model,
      year,
      pricePerDay,
      category,
      transmission,
      fuel_type,
      seating_capacity,
      location,
      description,
    } = carData;

    // ✅ Validate required fields
    if (
      !brand ||
      !model ||
      !year ||
      !pricePerDay ||
      !category ||
      !transmission ||
      !fuel_type ||
      !seating_capacity ||
      !description
    ) {
      return res.status(400).json({
        success: false,
        message: "All car fields are required",
      });
    }

    // 📍 Validate location
    if (!location?.area || !location?.city || !location?.state) {
      return res.status(400).json({
        success: false,
        message: "Complete location is required",
      });
    }

    const car = await Car.create({
      owner: req.user._id,
      brand,
      model,
      image,
      year,
      pricePerDay,
      category,
      transmission,
      fuel_type,
      seating_capacity,
      location,
      description,
    });

    return res.status(201).json({
      success: true,
      message: "Car added successfully",
      car,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};