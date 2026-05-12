import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAppContext } from "../context/AppContext"

function SmartSearchBox() {
  const { axios } = useAppContext()
  const navigate = useNavigate()

  const [prompt, setPrompt] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSearch = async () => {
    if (!prompt.trim()) return

    try {
      setLoading(true)

      const { data } = await axios.post("/api/smart-search", {
        prompt,
      })

      // always go to search page
      navigate("/search", {
        state: {
          cars: data?.cars || [],
          query: prompt,
        },
      })

    } catch (err) {
      navigate("/search", {
        state: { cars: [], query: prompt },
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center w- max-w-xl border border-gray-300 rounded-full overflow-hidden bg-white">

      <input
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        
        className="w-full px-4 py-2 outline-none text-sm"
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
      />

      <button
        onClick={handleSearch}
        disabled={loading}
        className="px-4 py-2 bg-primary text-white text-sm"
      >
        {loading ? "..." : "Search"}
      </button>

    </div>
  )
}

export default SmartSearchBox