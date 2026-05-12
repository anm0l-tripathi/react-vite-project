import Car from "../models/car.js"
import { parsePrompt } from "../utils/parsePrompt.js"
import { getCoordinates } from "../utils/getCoordinates.js"
import { getDistanceInKm } from "../utils/distance.js"

export const smartSearch = async (req, res) => {
  try {
    const { prompt } = req.body

    const parsed = parsePrompt(prompt)

    let query = { isAvailable: true }

    // =========================================
    // 🎯 FILTERS
    // =========================================

    // 🚗 seating
    if (parsed.seating_capacity) {
      query.seating_capacity = parsed.seating_capacity
    }

    // 💰 price
    if (parsed.pricePerDay) {
      query.pricePerDay = parsed.pricePerDay
    }

    // ⛽ fuel
    if (parsed.fuelType) {
      query.fuel_type = {
        $regex: parsed.fuelType,
        $options: "i",
      }
    }

    // ⚙️ transmission
    if (parsed.transmission) {
      query.transmission = {
        $regex: parsed.transmission,
        $options: "i",
      }
    }

    // 🚘 brand
    if (parsed.brand) {
      query.brand = {
        $regex: parsed.brand,
        $options: "i",
      }
    }

    // =========================================
    // 🔎 TEXT SEARCH
    // =========================================

    if (parsed.searchWords?.length) {
      query.$or = []

      parsed.searchWords.forEach((word) => {
        query.$or.push(
          { brand: { $regex: word, $options: "i" } },
          { model: { $regex: word, $options: "i" } },
          { category: { $regex: word, $options: "i" } },
          { transmission: { $regex: word, $options: "i" } },
          { fuel_type: { $regex: word, $options: "i" } },
          { "location.area": { $regex: word, $options: "i" } },
          { "location.city": { $regex: word, $options: "i" } },
          { "location.state": { $regex: word, $options: "i" } }
        )
      })
    }

    // =========================================
    // 🚀 SMART LOCATION PRIORITY SYSTEM
    // =========================================

    let cars = []

    // 📍 STEP 1: EXACT LOCATION MATCH
    if (parsed.locationText) {
      console.log("🔍 SMART LOCATION SEARCH:", parsed.locationText)

      const locationRegex = new RegExp(parsed.locationText, "i")

      cars = await Car.find({
        ...query,
        $or: [
          { "location.area": locationRegex },
          { "location.city": locationRegex },
          { "location.state": locationRegex },
        ],
      })

      console.log("📍 EXACT MATCH CARS:", cars.length)
    }

    // 📍 STEP 2: FALLBACK QUERY
    if (!cars.length) {
      console.log("⚠️ No exact match → fallback to normal query")

      cars = await Car.find(query)
    }

    // =========================================
    // 🌍 GEO LOCATION
    // =========================================

    let lat = null
    let lng = null

    if (parsed.locationText) {
      const coords = await getCoordinates(parsed.locationText)

      if (coords) {
        lat = coords.lat
        lng = coords.lng
      }
    }

    // =========================================
    // 🔥 DEBUG LOGS
    // =========================================

    console.log("PROMPT:", prompt)
    console.log("PARSED:", parsed)
    console.log("locationText:", parsed.locationText)
    console.log("LAT:", lat)
    console.log("LNG:", lng)

    // =========================================
    // 📍 DISTANCE SORTING
    // =========================================

    if (lat && lng) {
      cars = cars
        .map((car) => {
          const hasCoords =
            car.location?.lat != null &&
            car.location?.lng != null

          // ✅ keep cars without coordinates
          if (!hasCoords) {
            return {
              ...car.toObject(),
              distance: null,
            }
          }

          const distance = getDistanceInKm(
            lat,
            lng,
            car.location.lat,
            car.location.lng
          )

          console.log(
            `🚗 CAR: ${car.brand} ${car.model} | DIST: ${distance.toFixed(2)} km`
          )

          return {
            ...car.toObject(),
            distance,
          }
        })
        .filter((car) => car !== null)
        .sort((a, b) => {
          // 📍 priority:
          // 1. cars with distance first
          // 2. nearest first
          // 3. null distances last

          if (a.distance == null && b.distance == null) return 0
          if (a.distance == null) return 1
          if (b.distance == null) return -1

          return a.distance - b.distance
        })
    }

    // =========================================
    // ✅ RESPONSE
    // =========================================

    res.json({
      success: true,
      count: cars.length,
      cars,
    })

  } catch (err) {
    console.error(err)

    res.status(500).json({
      success: false,
      message: "Server Error",
    })
  }
}