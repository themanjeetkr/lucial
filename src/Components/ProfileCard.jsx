import React, { useState } from "react";

import rectangle from '../assets/rectangle.png'

const ProfileCard = () => {
  const [activeTab, setActiveTab] = useState("About Me");

  const tabs = ["About Me", "Experiences", "Recommended"];

  const mockImages = [
    { id: 1, url: "https://via.placeholder.com/300x200" },
    { id: 2, url: "https://via.placeholder.com/300x200" },
    { id: 3, url: "https://via.placeholder.com/300x200" },
    
  ];

  const handleAddImage = () => {
    console.log("Add image clicked!");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#1e2126] gap-10 p-8">
      
   
      <div className="w-full max-w-xl bg-[#363c43] border border-[#374151] rounded-2xl shadow-2xl p-8">
     
        <div className="">
        <div className="flex items-center space-x-6 border-b border-gray-600 pb-3 mb-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-sm font-medium pb-1 px-3 py-1 rounded-md transition-all duration-300 ${
                activeTab === tab
                  ? "bg-black text-white border-b-2 border-gray-300"
                  : "text-gray-400 hover:bg-black/20 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        </div>

    
        <div className="text-gray-300 text-[15px] leading-relaxed space-y-3">
          <p>
            Hello! I’m <span className="text-white font-medium">Dave</span>, your
            sales rep here from Salesforce. I’ve been working at this awesome
            company for 3 years now.
          </p>
          <p>
            I was born and raised in Albany, NY & have been living in Santa Carla
            for the past 10 years with my wife Tiffany and my 4-year-old twin
            daughters — Emma and Ella.
          </p>
        </div>
      </div>

    
      <div className="w-full max-w-xl bg-[#363c43] border border-[#374151] rounded-2xl shadow-2xl p-8">
 
        <div className="flex justify-between items-start mb-6 gap-4 flex-wrap">
          <div className="flex items-start gap-4">
            <button
              className="mt-1 h-8 w-8 text-lg font-bold text-gray-400 bg-[#2a3440] hover:bg-[#374151] rounded-full transition-all duration-200 border border-[#374151] shadow-lg flex items-center justify-center"
              aria-label="Help"
              onClick={() => console.log("Help clicked")}
            >
              ?
            </button>

            <button className="text-xl font-extrabold px-6 py-2 bg-[#171717] text-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              Gallery
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={handleAddImage}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-700 text-white rounded-xl shadow-lg transition-all duration-300 hover:bg-gray-600 hover:shadow-xl active:scale-95"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span className="text-sm font-semibold">ADD IMAGE</span>
            </button>

            <div className="flex space-x-2">
              <button className="h-10 w-10 bg-[#171717] rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-300 hover:bg-gray-700 active:scale-90">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
              </button>
              <button className="h-10 w-10 bg-[#33383f] rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-300 hover:bg-gray-700 active:scale-90">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        
        <div className="flex space-x-4 md:space-x-6 overflow-x-auto pb-2">
   {mockImages.map((img) => (
  <div
    key={img.id} // Use unique id for key
    className="w-48 h-36 md:w-64 md:h-48 bg-[#33383f] rounded-xl overflow-hidden shadow-xl border-2 border-transparent transition-all duration-300 hover:border-[#1c1e20] cursor-pointer group"
  >
    <img
      src={rectangle} // Assuming each img has a src
      alt={`Gallery Image ${img.id}`}
      className="w-full h-full object-cover transition-transform duration-300 transform group-hover:scale-105 group-hover:-rotate-2 group-hover:translate-x-1"
    />
  </div>
))}

        </div>

        <div className="mt-8">
          <div className="h-1.5 w-full bg-[#374151] rounded-full">
            <div className="h-1.5 w-1/4 bg-[#374151] rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
