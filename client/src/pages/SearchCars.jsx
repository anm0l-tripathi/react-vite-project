import { useLocation , useNavigate} from "react-router-dom"
import CarCard from "../components/CarCard"

function SearchCars() {
  const location = useLocation()
   const navigate = useNavigate()

  // ✅ ONLY AVAILABLE CARS WILL SHOW
  const cars = (location.state?.cars || []).filter(
    (car) => car.isAvailable
  )

  const query = location.state?.query || ""
  const hasValidDistance = cars.some(
    (car) => car.distance !== null && car.distance !== undefined
  )

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">

      <h2 className="text-xl font-semibold mb-4">
        Search Results for: "{query}"
      </h2>

      {/* EMPTY STATE */}
      {cars.length === 0 && (
        <div className="text-center text-gray-500 mt-10">
          No available cars found 😕
        </div>
      )}

       {/* =========================================
          🚫 HIDE TABLE IF NO DISTANCE
      ========================================= */}
      {cars.length > 0 && hasValidDistance && (
        <div className="overflow-x-auto rounded-lg shadow-lg border border-gray-200">

          <table className="w-full text-sm bg-white">

            {/* HEADER */}
            <thead className="bg-gradient-to-r from-blue-600 to-blue-500 text-white">
              <tr>
                <th className="p-3 text-left">Brand</th>
                <th className="p-3 text-left">Model</th>
                <th className="p-3 text-left">Category</th>
                <th className="p-3 text-left">Fuel</th>
                <th className="p-3 text-left">Price</th>
                <th className="p-3 text-left">City</th>
                <th className="p-3 text-left">Distance</th>
                 <th className="p-3 text-left">Action</th>
                
              </tr>
            </thead>

            {/* BODY */}
            <tbody>

              {cars.map((car, index) => (
                <tr
                  key={car._id}
                  className={`
                    border-b transition
                    hover:bg-gray-50
                    ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  `}
                >

                  <td className="p-3 font-medium text-gray-800">
                    {car.brand}
                  </td>

                  <td className="p-3 text-gray-700">
                    {car.model}
                  </td>

                  <td className="p-3 text-gray-600">
                    {car.category}
                  </td>

                  <td className="p-3 text-gray-600">
                    {car.fuel_type}
                  </td>

                  <td className="p-3 font-semibold text-gray-800">
                    ₹{car.pricePerDay}
                  </td>

                  <td className="p-3 text-gray-600">
                    {car.location?.city || "N/A"}
                  </td>

                  {/* DISTANCE BADGE */}
                  <td className="p-3">
                    {car.distance ? (
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                        {car.distance.toFixed(2)} km
                      </span>
                    ) : (
                      <span className="text-gray-400 text-xs">N/A</span>
                    )}
                  </td>
                   <td className="p-3">
                    <button
                      onClick={() =>  navigate(`/car-details/${car._id}`)}
                      className="px-4 py-1 bg-blue-600 text-white rounded-full text-xs font-semibold hover:bg-blue-700 transition"
                    >
                      Order now
                    </button>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>
        </div>
      )}

      {/* NO DISTANCE MESSAGE */}
      {cars.length > 0 && !hasValidDistance && (
        <div className="text-center text-gray-500 mt-10">
          No nearby cars found (location not available) 😕
        </div>
      )}

      {/* RESULTS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4  mt-8">

        {cars.map((car) => (
          <CarCard key={car._id} car={car} />
        ))}

      </div>
    </div>
  )
}

export default SearchCars