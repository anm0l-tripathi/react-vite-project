import React, { useEffect, useState } from "react";
import Title from "../components/Title";
import CarCard from "../components/CarCard";
import { useSearchParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { motion } from "motion/react";
import toast from "react-hot-toast";

import CarSearch from "../components/CarSearch";

const Cars = () => {

  const [searchParams] = useSearchParams();
  const { cars, axios } = useAppContext();

  const [filteredCars, setFilteredCars] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {

    const locationQuery = searchParams.get("location");
    const pickupDate = searchParams.get("pickupDate");
    const returnDate = searchParams.get("returnDate");

    // ✅ SEARCH MODE
    if (locationQuery && pickupDate && returnDate) {

      setLoading(true);

      axios.post("/api/bookings/check-availability", {
        location: locationQuery,
        pickupDate,
        returnDate,
      })
      .then(({ data }) => {
        if (data.success) {
          setFilteredCars(data.availableCars || []);
        } else {
          toast.error(data.message);
        }
      })
      .catch(() => {
        toast.error("Error fetching cars");
      })
      .finally(() => {
        setLoading(false);
      });

    }

    // ✅ DEFAULT MODE
    else {
      setFilteredCars(
        cars?.filter(car => car?.isAvailable === true) || []
      );
    }

  }, [cars, searchParams, axios]);

  return (
    <div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center py-20 bg-light max-md:px-4"
      >
        <Title
          title="Available Cars"
          subTitle="Browse our selection of premium vehicles"
        />

        <CarSearch
          setFilteredCars={setFilteredCars}
          cars={cars}
          searchParams={searchParams}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="px-6 md:px-16 lg:px-24 xl:px-32 mt-10"
      >
        <p className="text-gray-500">
          {loading
            ? "Searching cars..."
            : `Showing ${filteredCars.length} Cars`}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
          {filteredCars.map((car) => (
            <CarCard key={car._id} car={car} />
          ))}
        </div>

        {!loading && filteredCars.length === 0 && (
          <p className="text-center text-gray-400 mt-10">
            No cars found
          </p>
        )}
      </motion.div>

    </div>
  );
};

export default Cars;