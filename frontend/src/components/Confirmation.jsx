import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Confirmation = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { refId } = state || { refId: "UNKNOWN" };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-50 text-center px-4 sm:px-6">
      {/* ✅ Green Circle with White Tick */}
      <div className="flex justify-center items-center w-20 h-20 sm:w-24 sm:h-24 bg-green-500 rounded-full mb-6 shadow-lg">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10 sm:w-12 sm:h-12 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="white"
          strokeWidth={3}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      {/* ✅ Booking Confirmation Message */}
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
        Booking Confirmed
      </h1>

      {/* ✅ Reference ID */}
      <p className="text-gray-700 text-base sm:text-lg mb-6">
        Ref ID: <span className="font-mono font-semibold">{refId}</span>
      </p>

      {/* ✅ Back to Home Button */}
      <button
        onClick={() => navigate("/")}
        className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold transition w-full sm:w-auto"
      >
        Back to Home
      </button>
    </div>
  );
};

export default Confirmation;
