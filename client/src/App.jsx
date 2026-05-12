import React from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useAppContext } from './context/AppContext'

// Pages
import Home from './pages/Home'
import CarDetails from './pages/CarDetails'
import Cars from './pages/Cars'
import MyBooking from './pages/MyBooking'

// Owner
import Layout from './pages/owner/Layout'
import Dashboard from './pages/owner/Dashboard'
import AddCar from './pages/owner/AddCar'
import ManageCars from './pages/owner/ManageCars'
import ManageBooking from './pages/owner/ManageBooking'

// Auth
import AuthPage from './pages/AuthPage'
import ForgotPassword from './components/ForgotPassword'
import OtpPage from './pages/OtpPage'
import ResetPassword from './pages/ResetPassword'

// Layout
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SearchCars from "./pages/SearchCars"

const App = () => {
  const { token } = useAppContext()
  const location = useLocation()
  

  const storedToken = localStorage.getItem("token")
  const isLoggedIn = token || storedToken

  const isOwnerPath = location.pathname.startsWith('/owner')

  const publicRoutes = ["/forgot-password", "/otp", "/reset-password"]
  const isPublicRoute = publicRoutes.includes(location.pathname)

  
  

  // 🔐 BLOCK ENTIRE APP IF NOT LOGGED IN
  if (!isLoggedIn && !isPublicRoute) {
    return (
      <>
        <Toaster />
        <AuthPage />
      </>
    )
  }

  return (
    <>
      <Toaster />

      {!isOwnerPath && <Navbar />}

      <Routes>

        {/* USER ROUTES */}
        <Route path='/' element={<Home />} />
        <Route path='/car-details/:id' element={<CarDetails />} />
        <Route path='/cars' element={<Cars />} />
        <Route path='/my-bookings' element={<MyBooking />} />
        <Route path="/search" element={<SearchCars />} />

        {/* OWNER ROUTES */}
        <Route path='/owner' element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path='add-car' element={<AddCar />} />
          <Route path='manage-cars' element={<ManageCars />} />
          <Route path='manage-bookings' element={<ManageBooking />} />
        </Route>

        {/* AUTH ROUTES */}
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/otp" element={<OtpPage />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>

      {!isOwnerPath && <Footer />}
    </>
  )
}

export default App