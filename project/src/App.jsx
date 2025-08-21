import React from "react";

export default function ZCSRAChartDesk() {
  return (
    <div className="min-h-screen bg-pink-50 flex flex-col items-center justify-center p-6">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-4">
          {/* Logo */}
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Coat_of_arms_of_Zanzibar.svg/800px-Coat_of_arms_of_Zanzibar.svg.png"
            alt="ZCSRA Logo"
            className="h-20 w-20"
          />
          <div className="text-left">
            <h1 className="text-lg font-bold text-black">
              ZANZIBAR CIVIL STATUS REGISTRATION AGENCY
            </h1>
            <h2 className="text-xl font-bold text-blue-700">CHART DESK</h2>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <h2 className="text-2xl font-bold text-blue-900 mb-4 text-center">
        Welcome to ZCSRA CHART DESK
      </h2>

      {/* Content Card */}
      <div className="bg-white shadow-lg rounded-2xl flex flex-col md:flex-row items-center max-w-4xl w-full p-6 gap-6">
        {/* Left Text */}
        <div className="flex-1 text-center md:text-left">
          <p className="text-gray-800 text-lg mb-4">
            Report challenges, get timely support and stay connected
          </p>
          <p className="italic text-purple-700 font-medium mb-6">
            “all in one secure platform”
          </p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition">
            Sign in
          </button>
        </div>

        {/* Right Image */}
        <div className="flex-1">
          <img
            src="https://img.freepik.com/premium-photo/business-team-meeting-modern-office-working_236854-31384.jpg?w=740"
            alt="Office Desk"
            className="rounded-xl shadow-md"
          />
        </div>
      </div>
    </div>
  );
}
