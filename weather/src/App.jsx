import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [search, setSearch] = useState(false);
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `http://api.weatherapi.com/v1/current.json?key=9185b8ad0ef64f7793d61335251409&q=${city}&lang=te`
        );
        if (!response.ok) {
          setData({message : "Enter the city name correctly"})
          throw new Error("Error Fetching Data From API", response.status);
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        console.log(err);
      } finally {
        setSearch(false);
      }
    };
    fetchData();
  }, [search]);

  return (
    <div className="flex justify-center items-center w-full h-screen bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-300">
      <div className="flex flex-col md:flex-row gap-12 bg-white/70 backdrop-blur-md rounded-2xl shadow-2xl p-10">
        
        {/* Input Section */}
        <div className="rounded-xl p-6 bg-white shadow-lg border border-gray-200 w-80 flex flex-col items-center">
          <label className="text-2xl font-bold text-gray-700 mb-4">Enter City</label>
          <input
            className="border border-gray-300 w-full mb-4 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 text-gray-700"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter name of the city"
          />
          <button
            className="p-3 w-full rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold shadow-md transition"
            onClick={() => setSearch(true)}
          >
            Submit
          </button>
        </div>

        {/* Weather Data Section */}
        <div className="rounded-xl p-6 bg-white shadow-lg border border-gray-200 w-80 flex flex-col justify-center">
          {data && data.location ? (
            <>
              <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Weather Report</h2>
              <p className="text-lg text-gray-700"><span className="font-semibold">City:</span> {data.location.name}</p>
              <p className="text-lg text-gray-700"><span className="font-semibold">State:</span> {data.location.region}</p>
              <p className="text-lg text-gray-700"><span className="font-semibold">Temperature:</span> {data.current.temp_c} °C</p>
              <p className="text-lg text-gray-700"><span className="font-semibold">Condition:</span> {data.current.condition.text}</p>
              <p className="text-lg text-gray-700"><span className="font-semibold">UV Index:</span> {data.current.uv}</p>
            </>
          ) : (
            <p className="text-gray-500 italic text-center">{data.message}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
