import React, { useState } from 'react'
import { assets, menuLinks } from '../assets/assets'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { motion } from 'motion/react'
import SmartSearchBox from "./SmartSearchBox"

const Navbar = () => {

  const { setShowLogin, user, logout } = useAppContext()

  const location = useLocation()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const role = user?.role

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/70 backdrop-blur-xl"
      >

        <div className="flex items-center justify-between px-5 sm:px-8 md:px-14 lg:px-24 py-3">

          {/* LOGO */}
          <Link to="/" className="flex items-center">
            <img src={assets.logo} className="h-8 sm:h-9" />
          </Link>

          {/* SEARCH */}
          <div className="hidden sm:flex flex-1 mx-4 justify-center">
            <div className="w-full max-w-xs md:max-w-sm lg:max-w-md">
              <SmartSearchBox />
            </div>
          </div>

          {/* DESKTOP MENU */}
          <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-gray-600">

            {menuLinks.map((link, i) => (
              <Link
                key={i}
                to={link.path}
                className="relative group hover:text-black transition"
              >
                {link.name}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black group-hover:w-full transition-all"></span>
              </Link>
            ))}

            {role === "owner" && (
              <button
                onClick={() => navigate('/owner')}
                className="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 transition"
              >
                Dashboard
              </button>
            )}

            {/* ================= LOGIN / LOGOUT (FIXED STYLE) ================= */}
            <button
              onClick={() => { user ? logout() : setShowLogin(true) }}
              className={`
                px-5 py-2 rounded-lg font-medium transition-all duration-200
                shadow-sm hover:shadow-md hover:scale-[1.03]
                ${user
                  ? "bg-red-500 hover:bg-red-600 text-white"
                  : "bg-indigo-600 hover:bg-indigo-700 text-white"
                }
              `}
            >
              {user ? 'Logout' : 'Login'}
            </button>

          </nav>

          {/* MOBILE MENU BUTTON */}
          <button
            className="sm:hidden p-2 rounded-lg hover:bg-gray-100 transition"
            onClick={() => setOpen(true)}
          >
            <img src={assets.menu_icon} className="h-6 w-6" />
          </button>

        </div>

        {/* MOBILE SEARCH */}
        <div className="sm:hidden px-4 pb-3">
          <SmartSearchBox />
        </div>

      </motion.header>

      {/* ================= MOBILE DRAWER ================= */}
      <div className={`
        fixed inset-0 z-50 sm:hidden transition
        ${open ? "visible" : "invisible"}
      `}>

        {/* BACKDROP */}
        <div
          className={`absolute inset-0 bg-black/30 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />

        {/* PANEL */}
        <div className={`
          absolute right-0 top-0 h-full w-[80%] max-w-sm
          bg-white shadow-xl transform transition-transform duration-300
          ${open ? "translate-x-0" : "translate-x-full"}
        `}>

          {/* HEADER */}
          <div className="flex items-center justify-between px-5 py-4 border-b">
            <img src={assets.logo} className="h-8" />
            <button onClick={() => setOpen(false)}>
              <img src={assets.close_icon} className="h-6 w-6" />
            </button>
          </div>

          {/* LINKS */}
          <div className="flex flex-col gap-5 p-6 text-gray-700 font-medium">

            {menuLinks.map((link, i) => (
              <Link
                key={i}
                to={link.path}
                onClick={() => setOpen(false)}
                className="hover:text-black transition"
              >
                {link.name}
              </Link>
            ))}

            {role === "owner" && (
              <button
                onClick={() => {
                  navigate('/owner')
                  setOpen(false)
                }}
                className="px-4 py-2 bg-emerald-600 text-white rounded-lg"
              >
                Dashboard
              </button>
            )}

            {/* ================= MOBILE LOGIN/LOGOUT (FIXED STYLE) ================= */}
            <button
              onClick={() => {
                user ? logout() : setShowLogin(true)
                setOpen(false)
              }}
              className={`
                px-5 py-2 rounded-lg font-medium transition-all
                ${user
                  ? "bg-red-500 text-white"
                  : "bg-indigo-600 text-white"
                }
              `}
            >
              {user ? 'Logout' : 'Login'}
            </button>

          </div>

        </div>
      </div>
    </>
  )
}

export default Navbar