import React from "react";

const projects = [
  { name: "Hedgex", desc: "Centralized Exchange", color: "from-cyan-500 to-blue-500" },
  { name: "Bluechain", desc: "Advanced Crypto Trading Platform", color: "from-pink-500 to-purple-500" },
  { name: "Solana Trading Bot", desc: "High-performance trading tool", color: "from-yellow-500 to-orange-500" },
  { name: "NFT Guardians", desc: "Solana Rewards Platform", color: "from-indigo-500 to-blue-700" },
  { name: "Block Fund", desc: "Crypto Fund Incubator", color: "from-purple-500 to-blue-700" },
  { name: "Omex", desc: "Centralized Trading Suite", color: "from-pink-500 to-purple-600" },
];

export default function OurProjectPortfolio() {
  return (
    <div className="bg-black text-white px-8 lg:px-16 py-16">
  {/* Header Section */}
  <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 mb-12">
   <div className="flex flex-col items-center text-center lg:items-start lg:text-left justify-center">
      <h2 className="text-4xl font-bold mb-4">Our Project Portfolio</h2>
      <p className="text-gray-400 mb-6">
        Blockchain & Crypto Platforms <br />
        • Built by Bitorio. Built for the Future.
      </p>
      <button className="bg-blue-600 px-6 py-2 rounded-full font-medium hover:bg-blue-700 transition">
        Explore All
      </button>
    </div>

    {/* Top Row with 2 Cards */}
    <div className="grid grid-cols-2 gap-6">
      {[
  { title: "Block Fund", desc: "Crypto Fund Incubator", color: "from-blue-900/30 to-blue-500/30" },
  { title: "Omex", desc: "Centralized Trading Suite", color: "from-purple-900/30 to-purple-500/30" }
].map((item, idx) => (
        <div
          key={idx}
          className={`rounded-2xl p-6 min-h-[200px] relative 
            bg-gradient-to-br ${item.color} bg-opacity-40
            backdrop-blur-md border border-white/10 shadow-lg`}
        >
          <span className="bg-white/20  text-white text-sm px-3 py-1 rounded-full">
            {item.title}
          </span>
          <h3 className="mt-4 font-semibold">{item.desc}</h3>
          <p className="mt-2 text-sm text-gray-300 cursor-pointer hover:underline">
            View Project
          </p>
        </div>
      ))}
    </div>
  </div>

  {/* Bottom Row with 4 Cards */}
  <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    {[
  { title: "Hedgex", desc: "Centralized Exchange", color: "from-cyan-900/30 to-cyan-500/30" },
  { title: "Bluechain", desc: "Advanced Crypto Trading Platform", color: "from-red-900/30 to-pink-500/30" },
  { title: "Solana Trading Bot", desc: "High-performance trading tool", color: "from-yellow-900/30 to-yellow-500/30" },
  { title: "NFT Guardians", desc: "Solana Rewards Platform", color: "from-indigo-900/30 to-indigo-500/30" }
].map((item, idx) => (
      <div
        key={idx}
        className={`rounded-2xl p-6 min-h-[200px] relative 
          bg-gradient-to-br ${item.color} bg-opacity-40
          backdrop-blur-md border border-white/10 shadow-lg`}
      >
        <span className="bg-white/20 text-white text-sm px-3 py-1 rounded-full">
          {item.title}
        </span>
        <h3 className="mt-4 font-semibold">{item.desc}</h3>
        <p className="mt-2 text-sm text-gray-300 cursor-pointer hover:underline">
          View Project
        </p>
      </div>
    ))}
  </div>
</div>

  );
}
