import Image from "next/image";
import React from "react";
import logo from "../assets/Image.png"; // Replace with your actual logo
import facebook from '../assets/social-facebook.png'
import telegram from '../assets/Vector.png'
import Twitter from '../assets/Shape.png'
import Whatsapp from '../assets/Vector(1).png'
import Linkedin from '../assets/social-linkedin.png'
import Email from '../assets/email.png'
import Web from '../assets/earth.png'
import Loc from '../assets/location.png'

const Footer = () => {
    return (
        <footer className="bg-black text-white px-4 sm:px-6 lg:px-14 md:px-12 py-10">
  <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-center md:items-start text-center md:text-left">
    
    {/* Logo & Contact */}
    <div className="space-y-4">
      <div className="flex justify-center md:justify-start items-center gap-2">
        <Image src={logo} alt="BitOrio Logo" width={40} height={40} />
        <span className="font-bold text-lg text-white">BITORIO</span>
      </div>
      <p className="text-sm text-gray-300">
        Build With the Best in AI,<br /> SaaS & Blockchain,
      </p>

      <div className="space-y-1 text-sm text-gray-400">
        <div className="flex justify-center md:justify-start items-center gap-2">
          <Image src={Email} alt="email-" />
          <p>marketing@bitoriotech.com</p>
        </div>
        <div className="flex justify-center md:justify-start items-center gap-2">
          <Image src={Web} alt="web-" />
          <p>www.bitoriotech.com</p>
        </div>
        <div className="flex justify-center md:justify-start items-center gap-2">
          <Image src={Loc} alt="location-" />
          <p>Mumbai | Dubai | Gurugram</p>
        </div>
      </div>
    </div>

    {/* Company */}
    <div>
      <h4 className="text-blue-500 font-semibold mb-3">COMPANY</h4>
      <ul className="space-y-2 text-sm text-gray-300">
        <li>Career</li>
        <li>About Us</li>
        <li>Connect with us</li>
      </ul>
    </div>

    {/* Resources */}
    <div>
      <h4 className="text-blue-500 font-semibold mb-3">RESOURCES</h4>
      <ul className="space-y-2 text-sm text-gray-300">
        <li>Blogs & News</li>
        <li>Portfolio</li>
      </ul>
    </div>

    {/* Language & Socials */}
    <div className="flex flex-col items-center md:items-start gap-3">
      <select className="bg-black border border-blue-500 text-white px-4 py-2 rounded-md text-sm">
        <option>English - En</option>
        <option>Hindi - Hi</option>
      </select>
      <div className="flex gap-1 justify-center md:justify-start">
        {[facebook, telegram, Whatsapp, Linkedin, Twitter].map((icon, idx) => (
          <div
            key={idx}
            className="bg-black w-10 h-10 md:w-8 md:h-8 rounded-full hover:scale-110 transition flex items-center justify-center p-1"
          >
            <Image
              src={icon}
              alt={`social-icon-${idx}`}
              width={idx === 0 ? 12 : 20}
              height={idx === 0 ? 20 : 40}
              quality={100}
              priority={true}
            />
          </div>
        ))}
      </div>
    </div>
  </div>

  {/* Bottom Line */}
  <div className="mt-10 text-center text-xs text-gray-500">
    © Bitorio PvtLtd 2025
  </div>
</footer>

    );
};

export default Footer;
