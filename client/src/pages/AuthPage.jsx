import React from "react"
import Login from "../components/Login"
import ForgotPassword from "../components/ForgotPassword"
import { useAppContext } from "../context/AppContext"


const AuthPage = () => {
     const { showForgot } = useAppContext()

  return (

    
    <div className="min-h-screen relative overflow-hidden bg-black">

      {/* 🌌 GLOBAL BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#070A12] via-black to-[#0b1020]" />

      {/* 🌫 SOFT LIGHT GLOW */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.18),transparent_60%)]" />

      {/* 🚗 HERO CAR BACKGROUND (FULL RIGHT VISUAL DOMINANCE) */}
      <div className="absolute inset-0 md:ml-1/2 flex items-end justify-center">
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
          alt="luxury car"
          className="w-[98%] md:w-[98%] object-contain opacity-70"
        />
      </div>

      {/* DARK OVERLAY FOR TEXT READABILITY */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />

      {/* 🧠 WELCOME TEXT (NOW OVER CAR TOP AREA) */}
      <div className="absolute top-10 left-6 md:left-16 text-white z-20">
        <h1 className="text-3xl md:text-5xl font-bold">
          Welcome Back
        </h1>
        <p className="text-gray-300 mt-2 text-sm md:text-base max-w-md">
          Login to continue your premium car rental journey
        </p>
      </div>

      {/* 🔐 LOGIN CARD (FLOATING OVER DESIGN) */}
      <div className="relative z-30 min-h-screen flex items-center md:items-center justify-center md:justify-start px-6">

        <div className="w-full max-w-md bg-white/5 backdrop-blur-2xl   shadow-[0_0_60px_rgba(99,102,241,0.2)]">

          <Login />

         
          

        </div>

      </div>

        {/* FORGOT PASSWORD MODAL (ONLY WHEN ACTIVE) */}
      {showForgot && <ForgotPassword />}


    </div>
  )
}

export default AuthPage