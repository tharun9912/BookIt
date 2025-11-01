import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const Checkout = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [agree, setAgree] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [message, setMessage] = useState("");
  const [discount, setDiscount] = useState(0);
  const [finalTotal, setFinalTotal] = useState(0);

  if (!state) {
    return (
      <div className="text-center mt-10 text-gray-600 p-4">
        No booking details found.{" "}
        <button
          onClick={() => navigate("/")}
          className="text-yellow-600 font-semibold underline"
        >
          Go back
        </button>
      </div>
    );
  }

  const { experience, date, time, quantity, subtotal, taxes, total } = state;

  useEffect(() => {
    setFinalTotal(total);
  }, [total]);

  const applyPromo = async () => {
    if (!promoCode) {
      setMessage("⚠️ Please enter a promo code.");
      return;
    }

    const promoRegex = /^[A-Z0-9]{6,8}$/;
    if (!promoRegex.test(promoCode)) {
      setMessage("⚠️ Invalid promo code format. Use 6–8 uppercase letters/numbers.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:8000/api/promo/validate", {
        code: promoCode,
      });

      if (response.data.valid) {
        const discountValue = response.data.discount;
        setDiscount(discountValue);
        setFinalTotal((prevTotal) => Math.max(prevTotal - discountValue, 0));
        setMessage(`✅ Promo applied successfully! Discount: ₹${discountValue}`);
      } else {
        setDiscount(0);
        setFinalTotal(total);
        setMessage("❌ Invalid or expired promo code.");
      }
    } catch (error) {
      console.error("Error applying promo:", error);
      setMessage("❌ Server error while validating promo code.");
    }
  };

  const payButton = () => {
    if (!fullName || !email || !agree) {
      setMessage("⚠️ Please fill all fields and agree to the terms.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage("⚠️ Please enter a valid email address.");
      return;
    }

    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&";
    const refId = Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");

    navigate("/confirmation", {
      state: { refId },
    });
  };

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 4000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-6xl mx-auto">
      {/* 🔹 Top Row */}
      <div className="flex items-center mb-6 md:mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-black px-3 py-2 rounded-lg transition mr-3 md:mr-4"
        >
          ←
        </button>
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
          Checkout
        </h1>
      </div>

      {/* 🔹 Message Section */}
      {message && (
        <div className="mb-4 text-center text-red-600 font-medium text-sm sm:text-base">
          {message}
        </div>
      )}

      {/* 🔹 Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        {/* LEFT — Form */}
        <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6 space-y-5 sm:space-y-6">
          {/* Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-gray-800 mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-yellow-400 outline-none text-sm sm:text-base"
              />
            </div>
            <div>
              <label className="block font-semibold text-gray-800 mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-yellow-400 outline-none text-sm sm:text-base"
              />
            </div>
          </div>

          {/* Promo Code */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2 space-y-2 sm:space-y-0">
              <input
                type="text"
                placeholder="Enter code"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                className="flex-1 border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-yellow-400 outline-none uppercase text-sm sm:text-base"
              />
              <button
                onClick={applyPromo}
                className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 text-sm sm:text-base"
              >
                Apply
              </button>
            </div>
          </div>

          {/* Checkbox */}
          <div className="flex items-start sm:items-center space-x-2">
            <input
              type="checkbox"
              id="agree"
              checked={agree}
              onChange={() => setAgree(!agree)}
              className="w-4 h-4 mt-1 sm:mt-0"
            />
            <label htmlFor="agree" className="text-gray-700 text-sm sm:text-base">
              I agree to the terms and safety policy
            </label>
          </div>
        </div>

        {/* RIGHT — Summary */}
        <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6 space-y-3 text-sm sm:text-base">
          <div className="flex justify-between">
            <span className="text-gray-700">Experience</span>
            <span className="font-medium">{experience.destination}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-700">Date</span>
            <span className="font-medium">{date}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-700">Selected Time</span>
            <span className="font-medium">{time}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-700">Quantity</span>
            <span className="font-medium">{quantity}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-700">Subtotal</span>
            <span className="font-medium">₹{subtotal}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-700">Taxes</span>
            <span className="font-medium">₹{taxes.toFixed(2)}</span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between text-green-600 font-semibold">
              <span>Discount</span>
              <span>-₹{discount}</span>
            </div>
          )}

          <div className="flex justify-between text-lg font-bold border-t pt-3">
            <span>Total</span>
            <span>₹{finalTotal.toFixed(2)}</span>
          </div>

          <button
            className="mt-6 w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold transition text-sm sm:text-base"
            onClick={payButton}
          >
            Pay & Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
