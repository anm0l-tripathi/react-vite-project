import React, { useEffect, useState, useRef } from "react"
import { useNavigate } from "react-router-dom"

const NotFoundOrOffline = () => {

  const navigate = useNavigate()
  const [isOnline, setIsOnline] = useState(navigator.onLine)

  // GAME STATE
  const [isJumping, setIsJumping] = useState(false)
  const [score, setScore] = useState(0)
  const gameRef = useRef(null)
  const playerRef = useRef(null)
  const obstacleRef = useRef(null)

  // NETWORK DETECTION
  useEffect(() => {
    const online = () => setIsOnline(true)
    const offline = () => setIsOnline(false)

    window.addEventListener("online", online)
    window.addEventListener("offline", offline)

    return () => {
      window.removeEventListener("online", online)
      window.removeEventListener("offline", offline)
    }
  }, [])

  // SIMPLE GAME LOOP
  useEffect(() => {
    if (isOnline) return

    let interval = setInterval(() => {
      setScore((s) => s + 1)

      const player = playerRef.current
      const obstacle = obstacleRef.current

      if (!player || !obstacle) return

      const playerBottom = parseInt(window.getComputedStyle(player).bottom)
      const obstacleLeft = parseInt(window.getComputedStyle(obstacle).left)

      // collision check
      if (obstacleLeft < 60 && obstacleLeft > 0 && playerBottom < 50) {
        alert("💥 Game Over! Score: " + score)
        setScore(0)
        obstacle.style.left = "100%"
      }
    }, 100)

    return () => clearInterval(interval)
  }, [isOnline, score])

  // JUMP ACTION
  const jump = () => {
    if (isJumping) return
    setIsJumping(true)

    const player = playerRef.current
    if (!player) return

    player.style.bottom = "120px"

    setTimeout(() => {
      player.style.bottom = "0px"
      setIsJumping(false)
    }, 500)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">

      {/* STATUS */}
      {!isOnline ? (
        <>
          {/* OFFLINE HEADER */}
          <h1 className="text-3xl font-bold text-red-500 mb-2">
            🚫 You are Offline
          </h1>
          <p className="text-gray-600 mb-6 text-center">
            No internet connection detected. Try again later.
          </p>
        </>
      ) : (
        <>
          {/* 404 HEADER */}
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            404 - Page Not Found
          </h1>
          <p className="text-gray-600 mb-6 text-center">
            The page you are looking for doesn’t exist.
          </p>
        </>
      )}

      {/* BACK BUTTON */}
      <button
        onClick={() => navigate("/")}
        className="px-5 py-2 bg-black text-white rounded-lg mb-8"
      >
        Go Home
      </button>

      {/* ================= MINI GAME (ONLY WHEN OFFLINE) ================= */}
      {!isOnline && (
        <div
          ref={gameRef}
          className="relative w-full max-w-md h-40 bg-white border rounded-lg overflow-hidden"
          onClick={jump}
        >

          {/* PLAYER */}
          <div
            ref={playerRef}
            className="absolute bottom-0 left-10 w-10 h-10 bg-blue-500 rounded-md transition-all"
          />

          {/* OBSTACLE */}
          <div
            ref={obstacleRef}
            className="absolute bottom-0 right-0 w-8 h-8 bg-red-500"
            style={{
              animation: "moveObstacle 2s linear infinite"
            }}
          />

          {/* SCORE */}
          <div className="absolute top-2 left-2 text-sm text-gray-700">
            Score: {score}
          </div>

          <p className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-gray-500">
            Click to jump
          </p>

        </div>
      )}

      {/* CSS ANIMATION */}
      <style>
        {`
          @keyframes moveObstacle {
            0% { right: 0 }
            100% { right: 100% }
          }
        `}
      </style>

    </div>
  )
}

export default NotFoundOrOffline