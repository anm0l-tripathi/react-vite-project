import Booking from "../models/Booking.js";
import Car from "../models/Car.js";

// ==============================
// 🧠 NORMALIZE DATE (12 AM RULE)
// ==============================
const normalizeDate = (date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

// ==============================
// CHECK AVAILABILITY (CORE)
// ==============================
export const checkAvailability = async (carId, pickupDate, returnDate) => {
  const active = await Booking.find({
    car: carId,
    status: { $in: ["pending", "confirmed"] },
    pickupDate: { $lte: normalizeDate(returnDate) },
    returnDate: { $gte: normalizeDate(pickupDate) },
  });

  return active.length === 0;
};

// ==============================
// SEARCH CARS
// ==============================
export const searchCars = async (req, res) => {
  try {
    const { query } = req.query;

    const cars = await Car.find({
      isAvailable: true,
      $or: [
        { "location.area": { $regex: query, $options: "i" } },
        { "location.city": { $regex: query, $options: "i" } },
        { "location.state": { $regex: query, $options: "i" } },
        { brand: { $regex: query, $options: "i" } },
        { model: { $regex: query, $options: "i" } },
      ],
    });

    res.json({ success: true, cars });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ==============================
// CHECK AVAILABILITY OF CARS
// ==============================
export const checkAvailabilityofCar = async (req, res) => {
  try {
    const { location, pickupDate, returnDate } = req.body;

    let filter = {};

    if (location) {
      const cleanLocation = location
        .toLowerCase()
        .replace(/[()]/g, "")
        .trim();

      const keywords = cleanLocation.split(/\s+/);

      filter = {
        $and: keywords.map((word) => ({
          $or: [
            { "location.area": { $regex: word, $options: "i" } },
            { "location.city": { $regex: word, $options: "i" } },
            { "location.state": { $regex: word, $options: "i" } },
          ],
        })),
      };
    }

    const cars = await Car.find(filter);

    const results = await Promise.all(
      cars.map(async (car) => {
        const active = await Booking.find({
          car: car._id,
          status: { $in: ["pending", "confirmed"] },
          pickupDate: { $lte: normalizeDate(returnDate) },
          returnDate: { $gte: normalizeDate(pickupDate) },
        });

        return {
          ...car._doc,
          isAvailable: active.length === 0,
        };
      })
    );

    const availableCars = results.filter((c) => c.isAvailable);

    res.json({ success: true, availableCars });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ==============================
// CREATE BOOKING
// ==============================
export const createBooking = async (req, res) => {
  try {
    const { _id } = req.user;
    const { car, pickupDate, returnDate } = req.body;

    const isAvailable = await checkAvailability(
      car,
      pickupDate,
      returnDate
    );

    if (!isAvailable) {
      return res.json({
        success: false,
        message: "Car is not available for selected dates",
      });
    }

    const carData = await Car.findById(car);

    const start = normalizeDate(pickupDate);
    const end = normalizeDate(returnDate);

    const days = (end - start) / (1000 * 60 * 60 * 24) + 1;
    const price = carData.pricePerDay * days;

    await Booking.create({
      car,
      owner: carData.owner,
      user: _id,
      pickupDate,
      returnDate,
      price,
      status: "pending",
    });

    res.json({ success: true, message: "Booking created" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ==============================
// 🔥 COMMON STATUS UPDATE FUNCTION
// ==============================
const updateBookingStatus = async (bookings) => {
  const today = normalizeDate(new Date());

  for (let booking of bookings) {
    const pickup = normalizeDate(booking.pickupDate);
    const end = normalizeDate(booking.returnDate);

    // ❌ PENDING → CANCEL
    if (booking.status === "pending" && pickup < today) {
      booking.status = "cancelled";
      await booking.save();
    }

    // ✅ CONFIRMED → COMPLETED
    if (booking.status === "confirmed" && end < today) {
      booking.status = "completed";
      await booking.save();
    }
  }
};

// ==============================
// USER BOOKINGS
// ==============================
export const getUserBooking = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("car")
      .sort({ createdAt: -1 });

    await updateBookingStatus(bookings);

    res.json({
      success: true,
      bookings,
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ==============================
// OWNER BOOKINGS
// ==============================
export const getOwnerBooking = async (req, res) => {
  try {
    if (req.user.role !== "owner") {
      return res.json({ success: false, message: "Unauthorized" });
    }

    const bookings = await Booking.find({ owner: req.user._id })
      .populate("car user")
      .sort({ createdAt: -1 });

    await updateBookingStatus(bookings);

    res.json({
      success: true,
      bookings,
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ==============================
// CHANGE BOOKING STATUS
// ==============================
export const changedBookingStatus = async (req, res) => {
  try {
    const { _id } = req.user;
    const { bookingId, status } = req.body;

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.json({ success: false, message: "Booking not found" });
    }

    if (booking.owner.toString() !== _id.toString()) {
      return res.json({ success: false, message: "Unauthorized" });
    }

    booking.status = status;
    await booking.save();

    const car = await Car.findById(booking.car);

    if (car && status === "cancelled") {
      car.isAvailable = true;
      await car.save();
    }

    res.json({
      success: true,
      message: "Booking status updated",
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ==============================
// CANCEL BOOKING (USER)
// ==============================
export const cancelUserBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.body.bookingId);

    if (!booking) {
      return res.json({ success: false, message: "Not found" });
    }

    if (booking.user.toString() !== req.user._id.toString()) {
      return res.json({ success: false, message: "Unauthorized" });
    }

    booking.status = "cancelled";
    await booking.save();

    res.json({
      success: true,
      message: "Booking cancelled",
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};