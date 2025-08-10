import { CheckCircle } from "lucide-react";
import Image from "next/image";
import bck from '../assets/ourCore.png'
import matreial from '../assets/matreial.png'
const offeringsLeft = [
  "Blockchain & Web3 Development",
  "AI & Machine Learning Solutions",
  "Custom Software & SaaS Development",
  "Custom Token Development",
  "DevOps & CI/CD Pipelines",
  "UI/UX for Web & Mobile",
];

const offeringsRight = [
  { title: "DEX/CEX & NFT Platforms" },
  { title: "Token Development" },
  { title: "DeFi Modules" },
  { title: "Private Chains & DAO Tools" },
];

export default function CoreOfferings() {
  return (
    <section className="py-16 md:px-4 lg:px-14  bg-black text-white">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        {/* Left Text Content */}
        <div className="lg:w-1/2 space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-400">Our Core Offerings</h2>
          <p className="text-gray-300 text-sm md:text-base">
            Our End-to-End Product Engineering Services:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {offeringsLeft.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <CheckCircle className="text-blue-500 mt-1 w-5 h-5" />
                <span className="text-sm md:text-base">{item}</span>
              </div>
            ))}
          </div>
          <button className="mt-6 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold hover:scale-105 transition">
            Explore All →
          </button>
        </div>

        {/* Right Grid Boxes with Black Background */}
<div className="w-full lg:w-1/2">
  {/* Black Background Box */}
  <div className="relative rounded-xl p-4 mx-2">
    {/* Background Image */}
    <Image
      src={bck}
      alt="Background"
      fill
      className="object-cover rounded-xl"
    />

    {/* Grid Overlay */}
    <div className="relative z-20 grid grid-cols-2 gap-4">
      {offeringsRight.map((item, idx) => (
        <div
          key={idx}
          className="h-[149px] backdrop-transparent-sm bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col justify-center items-center text-center hover:border-blue-500/30 transition"
        >
          <Image src={matreial} alt="Icon" />
          <p className="text-sm md:text-base text-white mt-2">{item.title}</p>
        </div>
      ))}
    </div>
  </div>
</div>

      </div>
    </section>
  );
}
