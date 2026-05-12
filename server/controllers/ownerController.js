import imageKit from "../configs/imageKit.js"
import Booking from "../models/Booking.js"
import Car from "../models/Car.js"
import User from "../models/User.js"
import fs from "fs"

// ==============================
// ROLE CHANGE
// ==============================
export const changeRoleOwner = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.id

    await User.findByIdAndUpdate(userId, { role: "owner" })

    res.json({ success: true, message: "Now you can list cars" })
  } catch (error) {
    console.log(error.message)
    res.json({ success: false, message: error.message })
  }
}

// ==============================
// ADD CAR
// ==============================
export const addCar = async (req, res) => {
  try {
    const owner = req.user?._id || req.user?.id

    let car
    try {
      car = JSON.parse(req.body.carData)
    } catch {
      return res.json({ success: false, message: "Invalid car data" })
    }

    const imageFile = req.file

    if (!imageFile) {
      return res.json({ success: false, message: "Image is required" })
    }

    if (!car.location?.area || !car.location?.city || !car.location?.state) {
      return res.json({
        success: false,
        message: "Complete location required",
      })
    }

    const fileBuffer = fs.readFileSync(imageFile.path)

    const response = await imageKit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder: "/cars",
    })

    const optimizedImageUrl = imageKit.url({
      path: response.filePath,
      transformation: [
        {
          width: 1280,
          crop: "maintain_ratio",
          quality: "auto",
          format: "webp",
        },
      ],
    })

    fs.unlinkSync(imageFile.path)

    await Car.create({
      ...car,
      location: {
        ...car.location,
        lat: car.location?.lat || null,
        lng: car.location?.lng || null,
      },
      owner,
      image: optimizedImageUrl,
      isAvailable: true,
    })

    res.json({ success: true, message: "Car Added" })
  } catch (error) {
    console.log(error.message)
    res.json({ success: false, message: error.message })
  }
}

// ==============================
// GET OWNER CARS
// ==============================
export const getOwnerCars = async (req, res) => {
  try {
    const owner = req.user?._id || req.user?.id

    const cars = await Car.find({ owner })

    res.json({ success: true, cars })
  } catch (error) {
    console.log(error.message)
    res.json({ success: false, message: error.message })
  }
}

// ==============================
// TOGGLE CAR
// ==============================
export const toggleCarAvailability = async (req, res) => {
  try {
    const { carId } = req.body

    const car = await Car.findById(carId)

    if (!car) {
      return res.json({ success: false, message: "Car not found" })
    }

    car.isAvailable = !car.isAvailable
    await car.save()

    res.json({
      success: true,
      message: "Updated successfully",
      car,
    })
  } catch (error) {
    console.log(error.message)
    res.json({ success: false, message: error.message })
  }
}

// ==============================
// DELETE CAR
// ==============================
export const deleteCar = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.id
    const { carId } = req.body

    const car = await Car.findById(carId)

    if (!car) {
      return res.json({ success: false, message: "Car not found" })
    }

    if (car.owner.toString() !== userId.toString()) {
      return res.json({ success: false, message: "Unauthorized" })
    }

    await Car.findByIdAndDelete(carId)

    res.json({ success: true, message: "Car deleted successfully" })
  } catch (error) {
    console.log(error.message)
    res.json({ success: false, message: error.message })
  }
}

// ==============================
// DASHBOARD (UPDATED LOGIC)
// ==============================
export const getdashboardData = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.id
    const { role } = req.user

    if (role !== "owner") {
      return res.json({ success: false, message: "Unauthorized" })
    }

    const cars = await Car.find({ owner: userId })

    const bookings = await Booking.find({ owner: userId })
      .populate("car")
      .sort({ createdAt: -1 })

    // ✅ FIXED: proper status counts
    const pendingBookings = bookings.filter(b => b.status === "pending").length
    const confirmedBookings = bookings.filter(b => b.status === "confirmed").length
    const cancelledBookings = bookings.filter(b => b.status === "cancelled").length
     const completedBookings = bookings.filter(b => b.status === "completed").length

    const monthlyRevenue = bookings
      .filter(b => b.status === "completed")
      .reduce((acc, b) => acc + b.price, 0)

    res.json({
      success: true,
      dashboardData: {
        totalCars: cars.length,
        totalBookings: bookings.length,
        pendingBookings,
        confirmedBookings,
        cancelledBookings, 
        completedBookings,// ✅ NEW
        recentBookings: bookings.slice(0, 10),
        monthlyRevenue,
      },
    })
  } catch (error) {
    console.log(error.message)
    res.json({ success: false, message: error.message })
  }
}

// ==============================
// UPDATE USER IMAGE
// ==============================
export const updateUserImage = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.id

    const imageFile = req.file

    if (!imageFile) {
      return res.json({ success: false, message: "Image is required" })
    }

    const fileBuffer = fs.readFileSync(imageFile.path)

    const response = await imageKit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder: "/users",
    })

    const optimizedImageUrl = imageKit.url({
      path: response.filePath,
      transformation: [
        {
          width: 400,
          crop: "maintain_ratio",
          quality: "auto",
          format: "webp",
        },
      ],
    })

    fs.unlinkSync(imageFile.path)

    await User.findByIdAndUpdate(userId, {
      image: optimizedImageUrl,
    })

    res.json({ success: true, message: "Image Updated" })
  } catch (error) {
    console.log(error.message)
    res.json({ success: false, message: error.message })
  }
}