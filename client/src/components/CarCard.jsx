import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const CarCard = ({ car }) => {
  const currency = import.meta.env.VITE_CURRENCY
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/car-details/${car._id}`)
    scrollTo(0, 0)
  }

  const formatLocation = (location) => {
    if (!location) return 'N/A'
    const { area, city, state } = location
    return `${area || ''}, ${city || ''}, ${state || ''}`.replace(/^, |, $/g, '')
  }

  return (
    <div
      onClick={handleClick}
      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl border border-gray-100 hover:border-gray-200 transition-all duration-300 cursor-pointer"
    >
      {/* IMAGE SECTION */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

        {/* Availability badge */}
        {car.isAvailable && (
          <span className="absolute top-4 left-4 bg-green-500/90 backdrop-blur-md text-white text-xs font-medium px-3 py-1 rounded-full shadow">
            Available
          </span>
        )}

        {/* Price badge */}
        <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-md text-white px-3 py-2 rounded-xl">
          <span className="font-semibold text-lg">
            {currency}
            {car.pricePerDay}
          </span>
          <span className="text-xs text-white/70"> / day</span>
        </div>
      </div>

      {/* CONTENT SECTION */}
      <div className="p-5">
        {/* Title */}
        <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary transition">
          {car.brand.toUpperCase()} {car.model.toUpperCase()}
        </h3>

        <p className="text-sm text-gray-500 mt-1 group-hover:text-[#ff0000] transition-colors duration-300 ">
          {car.category} • {car.year}
        </p>

        {/* FEATURES */}
        <div className="grid grid-cols-2 gap-3 mt-4 text-gray-600 group-hover:text-[#ff0000] transition-colors duration-300">
          <div className="flex items-center gap-2 text-sm bg-gray-50 p-2 rounded-lg">
            <img src={assets.users_icon} className="h-4 w-4 " alt="Seats" />
            <span>{car.seating_capacity} Seats</span>
          </div>

          <div className="flex items-center gap-2 text-sm bg-gray-50 p-2 rounded-lg">
            <img src={assets.fuel_icon} className="h-4 w-4" alt="Fuel" />
            <span>{car.fuel_type}</span>
          </div>

          <div className="flex items-center gap-2 text-sm bg-gray-50 p-2 rounded-lg">
            <img src={assets.car_icon} className="h-4 w-4" alt="Transmission" />
            <span>{car.transmission}</span>
          </div>

          <div className="flex items-center gap-2 text-sm bg-gray-50 p-2 rounded-lg">
            <img src={assets.location_icon} className="h-4 w-4" alt="Location" />
            <span >{formatLocation(car.location)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CarCard