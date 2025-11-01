import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const ViewExperienceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [exp, setExp] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [dates, setDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [times, setTimes] = useState([]);
  const [message, setMessage] = useState("");

  // 🔹 Fetch experience details
  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/experiences/${id}`);
        setExp(res.data.data);
      } catch (err) {
        console.error("Failed to fetch details", err);
      }
    };
    fetchDetails();
  }, [id]);

  // 🔹 Generate next 6 days
  useEffect(() => {
    const today = new Date();
    const upcoming = Array.from({ length: 6 }, (_, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      return d.toDateString().slice(0, 10);
    });
    setDates(upcoming);
  }, []);

  // 🔹 Fetch time slots for selected date
  const handleDateSelect = async (date) => {
    setSelectedDate(date);
    setSelectedTime(null);
    try {
      const res = await axios.get(`http://localhost:8000/api/bookings/${id}/${date}`);
      setTimes(res.data.data.slots);
    } catch (err) {
      console.error("Error fetching slots:", err);
      setTimes([]);
    }
  };

  // 🔹 Confirm booking
  const handleConfirmBooking = async () => {
    if (!selectedDate || !selectedTime) {
      setMessage("⚠️ Please select both date and time before confirming.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:8000/api/bookings/book", {
        experienceId: id,
        date: selectedDate,
        time: selectedTime,
      });

      setMessage(res.data.message || "✅ Booking confirmed successfully!");

      // refresh slots
      const refreshed = await axios.get(`http://localhost:8000/api/bookings/${id}/${selectedDate}`);
      setTimes(refreshed.data.data.slots);

      navigate("/checkout", {
        state: {
          experience: exp,
          date: selectedDate,
          time: selectedTime,
          quantity,
          subtotal,
          taxes,
          total,
        },
      });
    } catch (err) {
      console.error("Error booking slot:", err);
      setMessage(err.response?.data?.message || "❌ Booking failed, please try again.");
    }
  };

  if (!exp) return <div className="text-center mt-10">Loading...</div>;

  const price = exp.price || 0;
  const subtotal = price * quantity;
  const taxes = subtotal * 0.1;
  const total = subtotal + taxes;

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-6xl mx-auto">
      {/* 🔹 UPPER HALF */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-10">
        {/* Left side - Image */}
        <div className="relative flex flex-col justify-center items-center">
          <button
            onClick={() => navigate("/")}
            className="absolute top-0 left-0 flex items-center space-x-2 text-gray-700 font-medium hover:text-yellow-600 transition"
          >
            <span className="text-lg">←</span>
            <span className="hidden sm:inline">Details</span>
          </button>

          <img
            src={exp.image}
            alt={exp.destination}
            className="mt-10 w-full max-w-md rounded-2xl shadow-md object-cover aspect-[4/3]"
          />
        </div>

        {/* Right side - Booking summary */}
        <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6 flex flex-col justify-between">
          <div className="space-y-4 text-sm sm:text-base">
            <div className="flex justify-between">
              <span className="font-semibold text-gray-700">Starts at</span>
              <span className="font-bold text-gray-900 text-lg sm:text-xl">₹{price}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-700">Quantity</span>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-1 bg-gray-200 rounded-md text-lg"
                >
                  -
                </button>
                <span className="font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-1 bg-gray-200 rounded-md text-lg"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex justify-between">
              <span className="font-semibold text-gray-700">Subtotal</span>
              <span className="font-medium">₹{subtotal}</span>
            </div>

            <div className="flex justify-between">
              <span className="font-semibold text-gray-700">Taxes</span>
              <span className="font-medium">₹{taxes.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-lg font-bold border-t pt-3">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={handleConfirmBooking}
            className="mt-6 w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold transition"
          >
            Confirm
          </button>

          {message && (
            <p className="text-center text-sm mt-2 text-gray-700">{message}</p>
          )}
        </div>
      </div>

      {/* 🔹 LOWER HALF (Left-aligned) */}
      <div className="w-full md:w-3/5">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 text-left">
          {exp.destination}
        </h2>
        <p className="text-gray-600 mb-4 text-sm sm:text-base">{exp.description}</p>

        {/* Choose Date */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-2 text-left text-base sm:text-lg">
            Choose Date
          </h3>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {dates.map((date) => (
              <button
                key={date}
                onClick={() => handleDateSelect(date)}
                className={`px-3 py-2 sm:px-4 sm:py-2 rounded-lg border text-sm sm:text-base ${
                  selectedDate === date
                    ? "bg-yellow-500 text-white border-yellow-500"
                    : "border-gray-300 text-gray-700"
                }`}
              >
                {date}
              </button>
            ))}
          </div>
        </div>

        {/* Choose Time */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-2 text-left text-base sm:text-lg">
            Choose Time
          </h3>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {times.length > 0 ? (
              times.map((slot) => (
                <button
                  key={slot.time}
                  disabled={slot.availableSpots === 0}
                  onClick={() => setSelectedTime(slot.time)}
                  className={`px-3 py-2 sm:px-4 sm:py-2 rounded-lg border flex flex-col items-center justify-center text-sm sm:text-base ${
                    slot.availableSpots === 0
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : selectedTime === slot.time
                      ? "bg-yellow-500 text-white border-yellow-500"
                      : "border-gray-300 text-gray-700"
                  }`}
                >
                  <span>{slot.time}</span>
                  <span className="text-xs text-red-500">
                    {slot.availableSpots === 0 ? "Sold Out" : `${slot.availableSpots} left`}
                  </span>
                </button>
              ))
            ) : (
              <p className="text-gray-500 text-sm sm:text-base">
                Select a date to view time slots.
              </p>
            )}
          </div>

          <p className="text-xs sm:text-sm text-gray-500 mt-2 text-left">
            All times are in IST (GMT +5:30)
          </p>
        </div>

        {/* About Section */}
        <div className="mt-6">
          <h3 className="text-black font-semibold text-base sm:text-lg mb-1 text-left">
            About
          </h3>
          <p className="text-gray-700 text-sm sm:text-base text-left">
            Scenic routes, trained guides and safety briefing. Maximum age 10.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ViewExperienceDetail;
