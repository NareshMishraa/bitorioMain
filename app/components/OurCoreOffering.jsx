import Image from "next/image";
import React from "react";
import blockchain1 from "../assets/Verticalcontainer.png";
import techstack1 from "../assets/Language.png";

const OurCoreOffering = () => {
  return (
    <section className="bg-black py-12 px-4 md:px-6 lg:px-14 text-white">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-semibold mb-12 text-[#00BFFF]">
          Our Tech Stack
        </h2>

        {/* Cards Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Left Card */}
          <div className="bg-gradient-to-br from-white/5 to-white/10 p-4 sm:p-6 rounded-2xl border border-white/10 shadow-lg flex flex-col items-start">
            <div className="relative w-full h-[250px] sm:h-[300px] md:h-[400px]">
              <Image
                src={blockchain1}
                alt="Blockchain Icons"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Right Card */}
          <div className="bg-gradient-to-br from-white/5 to-white/10 p-4 sm:p-6 rounded-2xl border border-white/10 shadow-lg flex items-center justify-center">
            <div className="relative w-full h-[250px] sm:h-[300px] md:h-[400px]">
              <Image
                src={techstack1}
                alt="Tech Stack Icons"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurCoreOffering;
