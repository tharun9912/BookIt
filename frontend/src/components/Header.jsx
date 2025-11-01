import React from "react";

const Header = ({ setSearchQuery }) => {
  const handleChange = (e) => {
    setSearchQuery(e.target.value); // ✅ updates App.jsx state instantly
  };

  return (
    <header className="flex flex-col sm:flex-row items-center justify-between bg-white shadow-md px-4 sm:px-8 py-3 space-y-3 sm:space-y-0">
      {/* 🔹 Logo Section */}
      <div className="flex items-center justify-center sm:justify-start w-full sm:w-auto">
        <img
          src="/HDLogo.png"
          alt="HD Logo"
          className="h-10 w-auto mr-0 sm:mr-2"
        />
      </div>

      {/* 🔹 Search Section */}
      <div className="flex items-center justify-center w-full sm:w-auto">
        <input
          type="text"
          placeholder="Search destinations..."
          onChange={handleChange}
          className="w-full sm:w-72 border border-gray-300 rounded-lg px-3 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
        />
      </div>
    </header>
  );
};

export default Header;
