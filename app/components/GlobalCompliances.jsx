import Image from "next/image";
import React from "react";

import icon1 from "../assets/gl1.png";
import icon2 from "../assets/gl2.png";
import icon3 from "../assets/gl3.png";
import icon4 from "../assets/gl4.png";

const GlobalCompliances = () => {
  return (
    <section className="bg-black text-white py-12 px-4 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6 lg:gap-10 items-center">
        {/* Left Content */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left justify-center">
          <h2 className="text-[45px] md:text-4xl font-bold mb-6 leading-snug">
            Global Compliances <br /> at the Core
          </h2>
          <p className="text-gray-300 mb-6 leading-relaxed text-base md:text-lg">
            Our platform is built with robust compliance frameworks to meet global regulatory standards. We strictly adhere to India’s FIU guidelines, UAE’s VARA regulations, US FinCEN requirements, and the European Union’s GDPR for data privacy. This ensures secure, lawful operations across jurisdictions while protecting user data and maintaining the highest levels of integrity and transparency.
          </p>
          <button className="text-white font-semibold flex items-center gap-2 hover:underline">
            Read more
            <span className="inline-block transform translate-x-0.5">&#8594;</span>
          </button>
        </div>

        {/* Right Compliance Icons */}
        <div className="grid grid-cols-2 gap-y-4 justify-items-center">
          {[icon1, icon2, icon3, icon4].map((icon, index) => (
            <div
              key={index}
              className="bg-[#0B0F15] rounded-2xl py-4 flex flex-col items-center justify-center sm:w-32 lg:w-55"
            >
              <Image
                src={icon}
                alt={`Compliance ${index + 1}`}
                width={60} 
                height={60}
                className="mb-4 object-contain border rounded-2xl"
              />
              <p className="text-center text-sm text-white font-medium">FinCEN<br />(US)</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GlobalCompliances;
