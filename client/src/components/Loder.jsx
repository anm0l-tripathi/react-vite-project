import React from 'react'

const Loder = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh] bg-light">
      
      <div className="relative flex items-center justify-center">
        
        {/* Pulse background */}
        <div className="absolute w-20 h-20 bg-primary/20 rounded-full animate-ping"></div>

        {/* Spinner */}
        <div className="w-14 h-14 border-4 border-gray-300 border-t-primary rounded-full animate-spin"></div>
      </div>

      <p className="mt-5 text-gray-600 text-sm font-medium">
        Fetching available cars...
      </p>

    </div>
  )
}

export default Loder
