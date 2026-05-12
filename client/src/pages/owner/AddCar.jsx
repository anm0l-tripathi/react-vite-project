import React, { useState } from 'react'
import Title from '../../components/owner/Title'
import { assets } from '../../assets/assets'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'
import PincodeForm from '../../components/PincodeForm'

const AddCar = () => {

  const { axios, currency } = useAppContext()

  const [image, setImage] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const [car, setCar] = useState({
    brand: '',
    model: '',
    year: '',
    pricePerDay: '',
    category: '',
    transmission: '',
    fuel_type: '',
    seating_capacity: '',
    location: {
      area: "",
      city: "",
      state: "",
       lat: null,
      lng: null
    },
    description: '',
  })

  // ✅ FIX: safe location update
  const handleLocationChange = (location) => {
    setCar((prev) => ({
      ...prev,
      location: location || {
        area: "",
        city: "",
        state: "", lat: null,
      lng: null
      }
    }))
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    if (isLoading) return
    setIsLoading(true)

    try {
      const formData = new FormData()
      formData.append('image', image)
      formData.append('carData', JSON.stringify(car))

      const { data } = await axios.post('/api/owner/add-car', formData)

      if (data.success) {
        toast.success(data.message)
        setImage(null)

        // ✅ FIX: reset safe state
        setCar({
          brand: '',
          model: '',
          year: '',
          pricePerDay: '',
          category: '',
          transmission: '',
          fuel_type: '',
          seating_capacity: '',
          location: {
            area: "",
            city: "",
            state: "",lat: null,
            lng: null
          },
          description: '',
        })

      } else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex-1 px-4 py-10 md:px-10 max-w-7xl mx-auto">

      <Title
        title='Add New Car'
        subTitle='Fill in details to list a new car for booking , including pricing, availability, and car specifications.'
      />

      <form
        onSubmit={onSubmitHandler}
        className='flex flex-col gap-5 text-gray-500 text-sm mt-6 max-w-xl'
      >

        {/* IMAGE */}
        <div className='flex items-center gap-2 w-full'>
          <label htmlFor="car-image">
            <img
              src={image ? URL.createObjectURL(image) : assets.upload_icon}
              alt=""
              className='h-14 rounded cursor-pointer'
            />
            <input
              type="file"
              id='car-image'
              accept='image/*'
              hidden
              onChange={e => setImage(e.target.files[0])}
            />
          </label>

          <p className='text-sm text-gray-500'>
            Upload a picture of your car
          </p>
        </div>

        {/* BRAND / MODEL */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>

          <div className='flex flex-col w-full'>
            <label>Brand</label>
            <input
              type="text"
              required
              className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'
              value={car.brand}
              onChange={e => setCar({ ...car, brand: e.target.value })}
            />
          </div>

          <div className='flex flex-col w-full'>
            <label>Model</label>
            <input
              type="text"
              required
              className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'
              value={car.model}
              onChange={e => setCar({ ...car, model: e.target.value })}
            />
          </div>

        </div>

        {/* YEAR / PRICE / CATEGORY */}
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>

          <div className='flex flex-col w-full'>
            <label>Year</label>
            <input
              type="number"
              required
              className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'
              value={car.year}
              onChange={e => setCar({ ...car, year: e.target.value })}
            />
          </div>

          <div className='flex flex-col w-full'>
            <label>Daily price ({currency})</label>
            <input
              type="number"
              required
              className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'
              value={car.pricePerDay}
              onChange={e => setCar({ ...car, pricePerDay: e.target.value })}
            />
          </div>

          <div className='flex flex-col w-full'>
            <label>Category</label>
            <select
              value={car.category}
              onChange={e => setCar({ ...car, category: e.target.value })}
              className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'
            >
              <option value="">Select a category</option>
              <option value="sedan">sedan</option>
              <option value="SUV">SUV</option>
              <option value="Van">Van</option>
              <option value="MPV">MPV</option>
            </select>
          </div>

        </div>

        {/* TRANSMISSION / FUEL / SEATS */}
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>

          <div className='flex flex-col w-full'>
            <label>Transmission</label>
            <select
              value={car.transmission}
              onChange={e => setCar({ ...car, transmission: e.target.value })}
              className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'
            >
              <option value="">Select</option>
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
              <option value="Semi_Automatic">Semi_Automatic</option>
            </select>
          </div>

          <div className='flex flex-col w-full'>
            <label>Fuel Type</label>
            <select
              value={car.fuel_type}
              onChange={e => setCar({ ...car, fuel_type: e.target.value })}
              className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'
            >
              <option value="">Select</option>
              <option value="Gas">Gas</option>
              <option value="Diesel">Diesel</option>
              <option value="Petrol">Petrol</option>
              <option value="Electric">Electric</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <div className='flex flex-col w-full'>
            <label>Seating Capacity</label>
            <input
              type="number"
              required
              className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'
              value={car.seating_capacity}
              onChange={e => setCar({ ...car, seating_capacity: e.target.value })}
            />
          </div>

        </div>

        {/* LOCATION */}
        <div className='flex flex-col w-full'>
          <label>Location</label>

          <PincodeForm onSelectLocation={handleLocationChange} />

          {car.location?.area || car.location?.city || car.location?.state ? (
            <div className='mt-2 text-xs text-gray-600'>
              Selected: {car.location.area}, {car.location.city}, {car.location.state}
            </div>
          ) : null}

        </div>

        {/* DESCRIPTION */}
        <div className='flex flex-col w-full'>
          <label>Description</label>
          <textarea
            rows={5}
            required
            className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'
            value={car.description}
            onChange={e => setCar({ ...car, description: e.target.value })}
          />
        </div>

        {/* BUTTON */}
        <button
          className='flex items-center gap-2 px-4 py-2.5 mt-4 bg-primary text-white rounded-md font-medium w-max cursor-pointer'
        >
          <img src={assets.tick_icon} alt="" />
          {isLoading ? 'Listing' : 'List your Car'}
        </button>

      </form>

    </div>
  )
}

export default AddCar