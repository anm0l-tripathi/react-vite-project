import { useState } from "react";

function PincodeForm({ onSelectLocation }) {
  const [pin, setPin] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [areas, setAreas] = useState([]);
  const [selectedArea, setSelectedArea] = useState("");

  const inputClass =
    "w-full px-3 py-2 mt-1 rounded-md border border-gray-300 bg-white text-gray-700 shadow-sm outline-none";

  // =========================
  // GET LAT LNG FROM OSM (NEW)
  // =========================
  const getLatLng = async (query) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`
      );
      const data = await res.json();

      if (!data || data.length === 0) return null;

      return {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
      };
    } catch (err) {
      console.log(err.message);
      return null;
    }
  };

  // =========================
  // FETCH PINCODE DATA
  // =========================
  const fetchPincode = async (value) => {
    const clean = value.replace(/\D/g, "").slice(0, 6);
    setPin(clean);

    if (clean.length !== 6) {
      setCity("");
      setState("");
      setAreas([]);
      setSelectedArea("");
      return;
    }

    try {
      const res = await fetch(
        `https://api.postalpincode.in/pincode/${clean}`
      );

      const data = await res.json();

      if (data?.[0]?.Status === "Success") {
        const posts = data[0].PostOffice;

        setAreas(posts);
        setCity(posts[0].District);
        setState(posts[0].State);
      } else {
        setAreas([]);
        setCity("");
        setState("");
      }
    } catch (err) {
      console.log(err.message);
    }
  };

  // =========================
  // SELECT AREA (UPDATED)
  // =========================
  const handleSelectArea = async (area) => {
    setSelectedArea(area.Name);

    const query = `${area.Name}, ${area.District}, ${area.State}`;
    const geo = await getLatLng(query);

    const locationData = {
      area: area.Name,
      city: area.District,
      state: area.State,
      lat: geo?.lat || null,
      lng: geo?.lng || null,
    };

    onSelectLocation(locationData);
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-xl shadow-md border">

      <h2 className="text-xl font-semibold mb-4">
        PIN Code Details
      </h2>

      <input
        className={inputClass}
        placeholder="Enter PIN code"
        value={pin}
        maxLength={6}
        onChange={(e) => fetchPincode(e.target.value)}
      />

      <input className={inputClass} placeholder="City" value={city} readOnly />

      <input className={inputClass} placeholder="State" value={state} readOnly />

      {areas.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-2">
          {areas.map((area, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleSelectArea(area)}
              className={`px-3 py-2 text-sm border rounded-md text-left ${
                selectedArea === area.Name
                  ? "bg-blue-500 text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              {area.Name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default PincodeForm;