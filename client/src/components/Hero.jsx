import React, { useState, useEffect } from 'react';
import { assets } from '../assets/assets';
import { useAppContext } from '../context/AppContext';
import { motion } from 'motion/react';

const Hero = () => {

  const [location, setLocation] = useState({
    area: '',
    city: '',
    state: ''
  });

  const [pincode, setPincode] = useState('');
  const [locationsList, setLocationsList] = useState([]);
  const [dateError, setDateError] = useState('');

  const {
    pickupDate,
    setPickupDate,
    returnDate,
    setReturnDate,
    navigate
  } = useAppContext();

  // ✅ FETCH PINCODE DATA
  const fetchPincodeData = async (pin) => {
    if (pin.length !== 6) return;

    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
      const data = await res.json();

      if (data[0].Status === "Success") {
        const postOffices = data[0].PostOffice;

        const formatted = postOffices.map((item) => ({
          area: item.Name,
          city: item.District,
          state: item.State
        }));

        setLocationsList(formatted);
      } else {
        setLocationsList([]);
      }

    } catch (error) {
      setLocationsList([]);
    }
  };

  // 🔥 CALL API WHEN PINCODE CHANGES
  useEffect(() => {
    fetchPincodeData(pincode);
  }, [pincode]);

  // ✅ DATE VALIDATION
  useEffect(() => {
    if (!pickupDate || !returnDate) return;

    if (new Date(returnDate) < new Date(pickupDate)) {
      setReturnDate('');
      setDateError('Return date must be after pickup date');
    } else {
      setDateError('');
    }
  }, [pickupDate, returnDate]);

  // ✅ SEARCH HANDLER (NO CHANGE)
  const handleSearch = (e) => {
    e.preventDefault();

    if (!location.area || !pickupDate || !returnDate) {
      setDateError('Please fill all fields');
      return;
    }

    if (new Date(returnDate) <= new Date(pickupDate)) {
      setDateError('Return date must be after pickup date');
      return;
    }

    navigate(
      `/cars?location=${location.area}&pickupDate=${pickupDate}&returnDate=${returnDate}`
    );
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="h-screen flex flex-col items-center justify-center gap-14 bg-light text-center"
      >

        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-5xl font-semibold"
        >
          Luxury cars on Rent
        </motion.h1>

        <motion.form
          onSubmit={handleSearch}
          initial={{ scale: 0.95, y: 50, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between p-6 rounded-full w-full max-w-80 md:max-w-200 bg-white shadow-lg"
        >

          <div className="flex flex-col md:flex-row items-start md:items-center gap-10">

            {/* 🔥 PINCODE + LOCATION */}
            <div className="flex flex-col gap-2">

              {/* PINCODE INPUT */}
              <input
                type="number"
                placeholder="Enter Pincode"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="px-3 py-2 border rounded-md"
              />

              {/* SELECT LOCATION */}
              <select
                required
                value={location.area}
                onChange={(e) => {
                  const value = e.target.value;

                  // 🔥 only ONE value will be used
                  setLocation({
                    area: value,
                    city: '',
                    state: ''
                  });
                }}
                className="px-3 py-2 border rounded-md"
              >
                <option value="">Select Location</option>

                {/* 🔥 AREA OPTIONS */}
                {locationsList.map((loc, i) => (
                  <option key={`area-${i}`} value={loc.area}>
                    {loc.area}
                  </option>
                ))}

                {/* 🔥 CITY OPTIONS */}
                {[...new Set(locationsList.map(loc => loc.city))].map((city, i) => (
                  <option key={`city-${i}`} value={city}>
                    {city}
                  </option>
                ))}

                {/* 🔥 STATE OPTIONS */}
                {[...new Set(locationsList.map(loc => loc.state))].map((state, i) => (
                  <option key={`state-${i}`} value={state}>
                    {state}
                  </option>
                ))}

              </select>

              <p className="text-sm text-gray-500">
                {location.area || 'Select location'}
              </p>

            </div>

            {/* PICKUP DATE */}
            <div className="flex flex-col gap-2">
              <label>Pick-up Date</label>
              <input
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>

            {/* RETURN DATE */}
            <div className="flex flex-col gap-2">
              <label>Return Date</label>
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                min={pickupDate || new Date().toISOString().split('T')[0]}
                disabled={!pickupDate}
                required
              />
            </div>

          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center gap-1 px-9 py-3 max-sm:mt-4 bg-primary hover:bg-primary-dull text-white rounded-full"
          >
            <img src={assets.search_icon} alt="search" className="brightness-300" />
            Search
          </motion.button>

        </motion.form>

        {dateError && (
          <p className="text-red-500 text-sm -mt-8">{dateError}</p>
        )}

        <motion.img
          initial={{ y: 100, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          src={assets.main_car}
          alt="car"
          className="max-h-74"
        />

      </motion.div>
    </>
  );
};

export default Hero;