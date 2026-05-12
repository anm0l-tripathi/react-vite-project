export const parsePrompt = (prompt) => {
  const text = prompt.toLowerCase()

  const filters = {}

  console.log("===================================")
  console.log("🔥 RAW PROMPT:", prompt)
  console.log("📝 LOWER TEXT:", text)

  // -------------------------
  // 🚗 SEATING
  // -------------------------
  const wordToNumber = {
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6,
    seven: 7,
    eight: 8,
  }

  let seatMatch =
    text.match(/(\d+)\s*seater/) ||
    text.match(/(\d+)\s*seat/) ||
    text.match(/(\d+)\s*seats/)

  if (seatMatch) {
    filters.seating_capacity = Number(seatMatch[1])
  } else {
    const words = text.split(" ")

    for (let i = 0; i < words.length; i++) {
      const num = wordToNumber[words[i]]

      if (num) {
        if (["seat", "seats", "seater"].includes(words[i + 1])) {
          filters.seating_capacity = num
          break
        }
      }
    }
  }

  console.log("🚗 SEAT MATCH:", seatMatch)
  console.log("🚗 SEATING FILTER:", filters.seating_capacity)

  // -------------------------
  // 👨‍👩‍👧‍👦 FAMILY INTENT
  // -------------------------
  const familyWords = ["family", "kids", "group"]

  const hasFamilyIntent = familyWords.some(word => text.includes(word))

  if (hasFamilyIntent && !filters.seating_capacity) {
    filters.seating_capacity = 6
  }

  console.log("👨‍👩‍👧‍👦 FAMILY INTENT:", hasFamilyIntent)

  // -------------------------
  // 💡 PRICE INTENT
  // -------------------------
  const cheapWords = ["cheap", "budget", "low", "affordable"]
  const expensiveWords = ["expensive", "premium", "luxury", "costly"]

  const hasCheapIntent = cheapWords.some(word => text.includes(word))
  const hasExpensiveIntent = expensiveWords.some(word => text.includes(word))

  if (hasCheapIntent && !hasExpensiveIntent) {
    filters.pricePerDay = { $lte: 200 }
  }

  if (hasExpensiveIntent && !hasCheapIntent) {
    filters.pricePerDay = { $gte: 300 }
  }

  console.log("💡 CHEAP INTENT:", hasCheapIntent)
  console.log("💡 EXPENSIVE INTENT:", hasExpensiveIntent)

  // -------------------------
  // 💰 PRICE FILTER
  // -------------------------
  const underMatch =
    text.match(/under\s*(\d+)/) ||
    text.match(/less\s*than\s*(\d+)/) ||
    text.match(/below\s*(\d+)/) ||
    text.match(/max\s*(\d+)/)

  const aboveMatch =
    text.match(/above\s*(\d+)/) ||
    text.match(/over\s*(\d+)/) ||
    text.match(/more\s*than\s*(\d+)/) ||
    text.match(/greater\s*than\s*(\d+)/) ||
    text.match(/min\s*(\d+)/)

  const betweenMatch =
    text.match(/(\d+)\s*to\s*(\d+)/) ||
    text.match(/between\s*(\d+)\s*and\s*(\d+)/)

  if (underMatch && underMatch[1]) {
    filters.pricePerDay = { $lte: Number(underMatch[1]) }
  } else if (aboveMatch && aboveMatch[1]) {
    filters.pricePerDay = { $gte: Number(aboveMatch[1]) }
  } else if (betweenMatch && betweenMatch[1] && betweenMatch[2]) {
    filters.pricePerDay = {
      $gte: Number(betweenMatch[1]),
      $lte: Number(betweenMatch[2]),
    }
  }

  console.log("💰 PRICE FILTER:", filters.pricePerDay)

  // -------------------------
  // ⚙️ TRANSMISSION
  // -------------------------
  const transmissionWords = {
    automatic: ["automatic", "auto", "amt"],
    manual: ["manual"],
    semi_automatic:["semi automatic","semi-automatic","semi auto","semi-auto"],
  }

  let transmissionMatch = null

  for (const [type, keywords] of Object.entries(transmissionWords)) {
    const found = keywords.some(word => text.includes(word))

    if (found) {
      transmissionMatch = type
      filters.transmission = type
      break
    }
  }

  console.log("⚙️ TRANSMISSION MATCH:", transmissionMatch)
  console.log("⚙️ TRANSMISSION FILTER:", filters.transmission)

  // -------------------------
  // ⛽ FUEL TYPE
  // -------------------------
  const fuelWords = {
    diesel: ["diesel"],
    petrol: ["petrol"],
    cng: ["cng"],
    gas:["gas"],
    hybrid:["hybrid"],
    electric: ["electric", "ev"],
  }

  let fuelMatch = null

  for (const [type, keywords] of Object.entries(fuelWords)) {
    const found = keywords.some(word => text.includes(word))

    if (found) {
      fuelMatch = type
      filters.fuelType = type
      break
    }
  }

  console.log("⛽ FUEL MATCH:", fuelMatch)
  console.log("⛽ FUEL FILTER:", filters.fuelType)

  // -------------------------
  // 📍 LOCATION
  // -------------------------
  const locationMatch =
    text.match(/in\s(.+?)(?:\sunder|\sabove|\sover|\s\d+|$)/) ||
    text.match(/near\s(.+?)(?:\sunder|\sabove|\sover|\s\d+|$)/)

  if (locationMatch) {
    filters.locationText = locationMatch[1].trim()
  }

  console.log("📍 LOCATION TEXT:", filters.locationText)

  // -------------------------
  // 🔎 CLEAN SEARCH WORDS
  // -------------------------
  const noiseWords = [
    "car",
    "cars",
    "cheap",
    "budget",
    "low",
    "affordable",
    "expensive",
    "premium",
    "luxury",
    "costly",
    "family",
    "kids",
    "group",
    "seater",
    "seat",
    "seats",
    "under",
    "above",
    "over",
    "less",
    "than",
    "more",
    "between",
    "and",
    "below",
    "greater",
    "max",
    "min",
    "in",
    "near",
    "to",
    "price",
    "pradesh",
    "nagar",
    "bazar",
    "colony",
    "road",
    "sector",
    "pur",
    "ganj",
    "chowk",
    "market",
    "for",

    // transmission
    "automatic",
    "auto",
    "amt",
    "manual",
    "semi automatic",
    "semi-automatic",
    "semi auto",
    "semi-auto",

    // fuel
    "diesel",
    "petrol",
    "cng",
    "electric",
    "ev",
    "gas",
    "hybrid",
    
  ]

  const numberWords = Object.keys(wordToNumber)

  const locationWords = filters.locationText
    ? filters.locationText.toLowerCase().split(/[\s,]+/)
    : []

  filters.searchWords = text
    .split(/[\s,]+/)
    .filter((word) => {
      return (
        word &&
        !noiseWords.includes(word) &&
        !numberWords.includes(word) &&
        !/^\d+$/.test(word) &&
        !/^\.+$/.test(word) &&
        !locationWords.includes(word)
      )
    })

  console.log("🔎 SEARCH WORDS:", filters.searchWords)
  console.log("===================================")

  return filters
}