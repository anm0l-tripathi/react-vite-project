import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const CarSearch = ({ setFilteredCars, cars, searchParams }) => {
  const { axios } = useAppContext();

  const [input, setInput] = useState("");

  const pickupLocation = searchParams.get("pickupLocation");
  const pickupDate = searchParams.get("pickupDate");
  const returnDate = searchParams.get("returnDate");

  const isSearchData = pickupLocation && pickupDate && returnDate;

  // 🔍 filter function
  const filterCars = (list) => {
    if (!input.trim()) return list;

    return list.filter((car) =>
      car.brand.toLowerCase().includes(input.toLowerCase()) ||
      car.model.toLowerCase().includes(input.toLowerCase()) ||
      car.category.toLowerCase().includes(input.toLowerCase()) ||
      car.transmission.toLowerCase().includes(input.toLowerCase())
    );
  };

  // 🚗 fetch available cars
  const fetchCars = async () => {
    try {
      const { data } = await axios.post(
        "/api/bookings/check-availability",
        {
          location: pickupLocation,
          pickupDate,
          returnDate,
        }
      );

      if (data.success) {
        if (data.availableCars.length === 0) {
          toast("No cars available");
        }

        setFilteredCars(filterCars(data.availableCars));
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  // 📦 initial load
  useEffect(() => {
    if (isSearchData) {
      fetchCars();
    } else {
      setFilteredCars(cars);
    }
  }, [cars]);

  // ⌨️ live search
  useEffect(() => {
    if (isSearchData) {
      fetchCars();
    } else {
      setFilteredCars(filterCars(cars));
    }
  }, [input]);

  return (
    <div className="flex items-center bg-white px-4 mt-6 max-w-[560px] w-full h-12 rounded-full shadow">

      <input
        type="text"
        placeholder="Search cars..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full h-full outline-none text-gray-600"
      />

      {input && (
        <button
          onClick={() => setInput("")}
          className="text-gray-400 text-sm"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default CarSearch;