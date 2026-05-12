import axios from "axios"

export const getCoordinates = async (place) => {
  try {
    if (!place) return null

    const cleaned = place
      .split(",")
      .map(p => p.trim())
      .filter(Boolean)

    const area = cleaned[0]
    const city = cleaned[1]
    const state = cleaned[2]

    const attempts = [
      `${area}, ${city}, India`,
      `${city}, ${state}, India`,
      `${city}, India`,
      `${state}, India`
    ].filter(Boolean)

    const url = `https://nominatim.openstreetmap.org/search`

    for (const query of attempts) {
      console.log("🌍 GEO TRY:", query)

      const { data } = await axios.get(url, {
        params: {
          q: query,
          format: "json",
          limit: 1,
          countrycodes: "in",
        },
        headers: {
          "User-Agent": "CarRentalApp/1.0",
        },
      })

      if (data && data.length) {
        return {
          lat: parseFloat(data[0].lat),
          lng: parseFloat(data[0].lon),
        }
      }
    }

    return null
  } catch (err) {
    console.log("❌ GEO ERROR:", err.message)
    return null
  }
}