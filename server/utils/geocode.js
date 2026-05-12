import axios from "axios"

export const getCoordinates = async (place) => {
  try {
    const url =
      `https://nominatim.openstreetmap.org/search?format=json&q=${place}`

    const { data } = await axios.get(url, {
      headers: {
        "User-Agent": "car-rental-app"
      }
    })

    if (!data.length) return null

    return {
      lat: parseFloat(data[0].lat),
      lng: parseFloat(data[0].lon)
    }
  } catch {
    return null
  }
}