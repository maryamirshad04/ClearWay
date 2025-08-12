
import React, { useState } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function CurrentJourney() {
  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);

  // Example progress percentage (arrow position)
  const progress = 40; // 0 to 100

  return (
    <div className="w-full h-screen relative">
      {/* Fullscreen Map */}
      <MapContainer
        center={[7.4115, 3.8964]}
        zoom={14}
        className="absolute top-0 left-0 w-full h-full z-0"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
      </MapContainer>

      {/* Completed Trip Overlay */}
      {completed && (
        <div className="absolute inset-0 bg-gray-500/70 flex items-center justify-center z-20">
          <div className="bg-[#1a1d23] text-white rounded-3xl p-8 w-[90%] max-w-md flex flex-col items-center gap-6 shadow-lg">
            {/* Small curved green mark */}
           
            <h2 className="text-2xl font-bold">Trip Completed!</h2>
            <button
              onClick={() => {
                setCompleted(false);
                setStarted(false);
              }}
              className="w-full border border-white rounded-full py-3 text-green-400 font-semibold"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Pre-start View */}
      {!started && !completed && (
        <div className="absolute bottom-0 w-full bg-gray-800 text-white rounded-t-3xl p-5 z-10">
          <h2 className="text-lg font-semibold mb-4">Best Route</h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-gray-700 pb-2">
              <span className="flex items-center gap-2">🚗 Distance</span>
              <span>8km away</span>
            </div>
            <div className="flex items-center justify-between border-b border-gray-700 pb-2">
              <span className="flex items-center gap-2">🚦 Traffic rate</span>
              <span>8% (Low)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">⏱ Estimated Time</span>
              <span>25 mins</span>
            </div>
          </div>

          <p className="text-xs text-gray-400 mt-3">
            Schools in session till 2pm • Banks open till 5pm • Road: Recently repaired
          </p>

          <button
            onClick={() => setStarted(true)}
            className="w-full bg-white text-black font-semibold py-3 rounded-full mt-5"
          >
            Start Trip
          </button>
        </div>
      )}

      {/* Ongoing Trip View */}
      {started && !completed && (
        <div className="absolute bottom-8 w-[90%] left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-lg px-4 py-3 flex flex-col items-center z-10">
          <div className="flex items-center w-full justify-between text-sm">
            <span>5km</span>
            <span>14 mins</span>
          </div>

          {/* Bar container */}
          <div className="w-full h-2 bg-gray-300 rounded-full mt-2 relative overflow-visible">
            {/* Grey to black gradient after arrow */}
            <div
              className="absolute top-0 bottom-0"
              style={{
                left: `${progress}%`,
                right: 0,
                background: "linear-gradient(to right, #d1d5db, black)"
              }}
            />
            {/* Green arrow */}
            <div
              className="absolute -top-[8px] w-0 h-0 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent border-l-[24px] border-l-green-500 z-10"
              style={{
                left: `${progress}%`,
                transform: "translateX(-50%)"
              }}
            />
          </div>

          {/* End Journey Button */}
          <button
            onClick={() => setCompleted(true)}
            className="mt-4 bg-red-500 text-white font-semibold py-2 px-4 rounded-full"
          >
            End Journey
          </button>
        </div>
      )}
    </div>
  );
}

// leaflet style in app.css me change kiya hai height to 100%