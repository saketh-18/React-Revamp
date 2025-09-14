import React, { useEffect, useRef, useState } from "react";

export default function Stopwatch() {
  const [time, setTime] = useState(0.0);
  const [clear, setClear] = useState(false);
  const timeRef = useRef(null);

  useEffect(() => {
    if (!clear) {
      timeRef.current = setInterval(() => {
        setTime((t) => +(t + 0.1).toFixed(2));
      }, 100);
    }
    return () => clearInterval(timeRef.current);
  }, [clear]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-sky-200 via-indigo-200 to-purple-300 text-slate-800">
      {/* Background with a subtle, futuristic gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-200 to-purple-300 -z-10"></div>
      
      <div 
        className="
          relative w-80 p-10 rounded-[2rem] 
          bg-white/30 backdrop-blur-xl border border-white/40
          shadow-lg shadow-black/20
          text-center transform transition-all duration-500
          hover:shadow-2xl hover:shadow-black/30
        "
      >
        {/* Header with a soft, clean aesthetic */}
        <h1 className="text-4xl font-extrabold text-slate-700 mb-6 tracking-wide drop-shadow-sm">
          STOPWATCH
        </h1>

        {/* Timer Display with a clean, modern font */}
        <div 
          className="
            text-7xl font-light text-slate-800 tracking-tight
            mb-8
          "
        >
          {time.toFixed(2)}s
        </div>

        {/* Buttons with translucent, glass-like states */}
        <div className="flex justify-center space-x-4 ">
          <button
            className="
              px-6 py-3 rounded-full font-bold uppercase tracking-wider 
              bg-red-500/80 text-white shadow-lg shadow-red-500/20
              hover:bg-red-600/90 transition-all duration-300 
              transform active:scale-95
            "
            onClick={() => setClear(true)}
          >
            Stop
          </button>
          <button
            className="
              px-6 py-3 rounded-full font-bold uppercase tracking-wider 
              bg-green-500/80 text-white shadow-lg shadow-green-500/20
              hover:bg-green-600/90 transition-all duration-300 
              transform active:scale-95
            "
            onClick={() => {
              setClear(false);
            }}
          >
            Start
          </button>
          <button
            className="
              px-6 py-3 rounded-full font-bold uppercase tracking-wider 
              bg-slate-400/80 text-white shadow-lg shadow-slate-400/20
              hover:bg-slate-500/90 transition-all duration-300 
              transform active:scale-95
            "
            onClick={() => {
              setTime(0);
              setClear(true);
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}