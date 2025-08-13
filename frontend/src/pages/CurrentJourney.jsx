
import React, { useState } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { FaMapMarkerAlt, FaCar, FaClock, FaRoute } from "react-icons/fa";
import { WiSmoke } from "react-icons/wi";
import { GiSmokeBomb } from "react-icons/gi";

export default function CurrentJourney() {
  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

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
        <div className="absolute bottom-0 w-full bg-gray-800 text-white rounded-t-3xl p-3 z-10">
          <div className="text-center text-sm font-semibold text-gray-200">
            Best Route
          </div>

          <div className="mt-1 space-y-1">

            {/* Distance */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center">
                  <FaCar className="text-green-400 text-lg" />
                </div>
                <div>
                  <div className="text-green-400 font-semibold">Distance</div>
                </div>
              </div>
              <div className="text-gray-200">8 km</div>
            </div>
            <div className="border-t border-gray-700" />

            {/* Traffic */}
            <div className="pt-2 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center">
                  <WiSmoke className="text-green-400 text-lg" />
                </div>
                <div>
                  <div className="text-green-400 font-semibold">Traffic rate</div>
                </div>
              </div>
              <div className="text-gray-200">8% (Low)</div>
            </div>
            <div className="border-t border-gray-700" />

            {/* Smog Level */}
            <div className="pt-2 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center">
                  <GiSmokeBomb className="text-green-400 text-lg" />
                </div>
                <div>
                  <div className="text-green-400 font-semibold">Smog Level</div>
                </div>
              </div>
              <div className="text-gray-200">Moderate</div>
            </div>
            <div className="border-t border-gray-700" />

            {/* ETA */}
            <div className="pt-2 pb-2 flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center">
                  <FaClock className="text-green-400 text-lg" />
                </div>
                <div>
                  <div className="text-green-400 font-semibold">Estimated Time</div>
                  <div className="text-gray-400 text-xs mt-1">
                    Schools till 2pm • Banks till 5pm • Road repaired
                  </div>
                </div>
              </div>
              <div className="text-gray-200 mt-1">25 mins</div>
            </div>
          </div>

          {/* Button (different size/style) */}
          <button
            onClick={() => setStarted(true)}
            className="w-full mt-4 bg-white hover:bg-gray-100 text-black rounded-xl py-2 font-semibold shadow-lg"
          >
            Start Trip
          </button>
        </div>
      )}

      {/* Ongoing Trip View */}
      {started && !completed && (
        <>
          {/* Progress bar container */}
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
              className="mt-4 bg-gray-800 hover:bg-gray-900 text-white font-semibold py-2 px-4 rounded-full"
            >
              End Journey
            </button>

            {/* Floating icon to open Best Route */}
            {!showDetails && (
              <button
                onClick={() => setShowDetails(true)}
                className="fixed bottom-4 right-4 bg-gray-800 hover:bg-gray-900 text-white p-3 rounded-full shadow-lg transition z-50 "
              >
                
                <FaRoute className="text-white text-base" />
              </button>
            )}
          </div>

          {/* Best Route Panel during journey */}
          {showDetails && (
            <div className="absolute bottom-0 w-full bg-gray-800 text-white rounded-t-3xl p-3 z-20">
              <div className="text-center text-sm font-semibold text-gray-200">
                Best Route
              </div>

              <div className="mt-1 space-y-1">
                {/* Distance */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
                      <FaCar className="text-green-400 text-base" />
                    </div>
                    <div>
                      <div className="text-green-400 font-semibold">Distance</div>
                    </div>
                  </div>
                  <div className="text-gray-200">5 km</div>
                </div>
                <div className="border-t border-gray-700" />

                {/* Traffic */}
                <div className="pt-1 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
                      <WiSmoke className="text-green-400 text-base" />
                    </div>
                    <div>
                      <div className="text-green-400 font-semibold">Traffic rate</div>
                    </div>
                  </div>
                  <div className="text-gray-200">8% (Low)</div>
                </div>
                <div className="border-t border-gray-700" />

                {/* Smog */}
                <div className="pt-1 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
                      <GiSmokeBomb className="text-green-400 text-base" />
                    </div>
                    <div>
                      <div className="text-green-400 font-semibold">Smog Level</div>
                    </div>
                  </div>
                  <div className="text-gray-200">Moderate</div>
                </div>
                <div className="border-t border-gray-700" />

                {/* ETA */}
                <div className="pt-1 pb-1 flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
                      <FaClock className="text-green-400 text-base" />
                    </div>
                    <div>
                      <div className="text-green-400 font-semibold">Estimated Time</div>
                      <div className="text-gray-400 text-xs mt-1">
                        Schools till 2pm • Banks till 5pm • Road repaired
                      </div>
                    </div>
                  </div>
                  <div className="text-gray-200 mt-1">14 mins</div>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setShowDetails(false)}
                className="w-full mt-3 bg-white hover:bg-gray-100 text-black border border-black rounded-xl py-1.5 font-semibold shadow-lg"
              >
                Close
              </button>
            </div>
          )}
        </>
      )}

    </div>
  );
}

// leaflet style in app.css me change kiya hai height to 100%
// app.css me button ka css remove kiya and hover wali cheese bhi 