import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Home = ({ experiences, setExperiences, searchQuery }) => {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // 📦 Load experiences from backend
  const loadExperiences = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/experiences");

      if (response.data?.status === "success") {
        setExperiences(response.data.data || []);
        setMessage(response.data.message || "Experiences loaded successfully ✅");
        setError("");
      } else {
        setError(response.data.message || "Something went wrong ❌");
        setExperiences([]);
      }
    } catch (err) {
      if (err.response) {
        setError(
          `${err.response.status} - ${err.response.data?.message || "Server error"}`
        );
      } else if (err.request) {
        setError("No response from server. Please check your connection.");
      } else {
        setError(`Error: ${err.message}`);
      }
      setMessage("");
      setExperiences([]);
    }
  };

  // 🔁 Load data once on mount
  useEffect(() => {
    loadExperiences();
  }, []);

  // ⏳ Auto-clear message & error after 4 seconds
  useEffect(() => {
    if (message || error) {
      const timer = setTimeout(() => {
        setMessage("");
        setError("");
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [message, error]);

  // 🔍 Filter based on search query
  const filteredExperiences = experiences.filter((exp) =>
    exp.destination.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // ✅ Navigate to details page
  const handleViewDetails = (id) => {
    navigate(`/experience/${id}`);
  };

  return (
    <div className="px-4 sm:px-6 md:px-8 py-6 max-w-7xl mx-auto">
      {/* ✅ Status Messages */}
      {message && (
        <div className="bg-green-100 text-green-700 p-3 rounded mb-3 text-center text-sm sm:text-base">
          ✅ {message}
        </div>
      )}
      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-3 text-center text-sm sm:text-base">
          ⚠️ {error}
        </div>
      )}

      {/* 🗂️ Experiences List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredExperiences.length > 0 ? (
          filteredExperiences.map((exp, i) => (
            <div
              key={i}
              className="rounded-xl shadow-md overflow-hidden bg-white hover:shadow-lg transition flex flex-col h-full"
            >
              {/* Image Section */}
              <div className="h-48 sm:h-44 md:h-40">
                <img
                  src={exp.image}
                  alt={exp.destination}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text Section */}
              <div className="p-4 flex flex-col justify-between flex-grow">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-gray-800 text-sm sm:text-base">
                    {exp.destination}
                  </h3>
                  <span className="text-gray-500 text-xs sm:text-sm">
                    {exp.city}
                  </span>
                </div>

                <p className="text-gray-600 text-xs sm:text-sm mb-3 flex-grow">
                  {exp.description}
                </p>

                <div className="flex justify-between items-center">
                  <p className="text-black font-semibold text-sm sm:text-base">
                    From ₹ {exp.price}
                  </p>
                  <button
                    className="bg-yellow-400 hover:bg-yellow-500 text-white text-xs sm:text-sm px-3 py-1.5 rounded-lg transition"
                    onClick={() => handleViewDetails(exp._id)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          !error && (
            <p className="text-center text-gray-500 text-sm sm:text-base">
              No experiences found.
            </p>
          )
        )}
      </div>
    </div>
  );
};

export default Home;
