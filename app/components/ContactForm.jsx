"use client"; // This needs to be client because it handles events

import React, { useState } from "react";
import Image from "next/image";
import telegram from "../assets/Vector.png";
import Twitter from "../assets/Shape.png";
import Whatsapp from "../assets/Vector(1).png";
import Instagram from "../assets/insta.png";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch("/api/sendEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      console.log("helo")

      if (res.ok) {
        setStatus("✅ Message sent successfully!");
        setFormData({ firstName: "", lastName: "", email: "", message: "" });
      } else {
        setStatus("❌ Failed to send message.");
      }
    } catch (error) {
      console.error(error);
      setStatus("❌ Something went wrong.");
    }
  };

  return (
    <section className="relative bg-black py-16 px-8 lg:px-16 md:px-12">
      <h2 className="text-center text-3xl md:text-4xl font-bold text-[#00A3FF] mb-10">Contact Us</h2>

      <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#07152f] to-[#081f48] rounded-2xl shadow-2xl p-8 flex flex-col md:flex-row md:space-x-8">
        
        {/* Left: Contact Info */}
        <div className="flex-1 text-white mb-8 md:mb-0">
          <h3 className="text-xl font-semibold mb-3">Contact Information</h3>
          <p className="text-gray-300 mb-6">Any question or remarks? Just write us a message!</p>

          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <span>(+971) 585892425</span>
            </div>
            <div className="flex items-center space-x-3">
              <span>marketing@bitoriotech.com</span>
            </div>
            <div className="flex items-center space-x-3">
              <span>Mumbai | Dubai | Gurugram</span>
            </div>
          </div>

          <div className="flex space-x-4 mt-6">
            <Image src={Twitter} alt="Twitter" />
            <Image src={Instagram} alt="Instagram" />
            <Image src={Whatsapp} alt="WhatsApp" />
            <Image src={telegram} alt="Telegram" />
          </div>
        </div>

        {/* Right: Form */}
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-white mb-3">Get in Touch!</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:space-x-2">
              <input name="lastName" value={formData.lastName} onChange={handleChange} type="text" placeholder="Last Name" className="flex-1 bg-[#0e1d40] text-white px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-cyan-400 mb-2 sm:mb-0" />
              <input name="firstName" value={formData.firstName} onChange={handleChange} type="text" placeholder="First Name" className="flex-1 bg-[#0e1d40] text-white px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-cyan-400" />
            </div>
            <input name="email" value={formData.email} onChange={handleChange} type="email" placeholder="Email" className="w-full bg-[#0e1d40] text-white px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-cyan-400" />
            <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Message" className="w-full bg-[#0e1d40] text-white px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-cyan-400"></textarea>
            <button type="submit" className="w-full bg-gradient-to-r from-cyan-400 bg-[#446AD3]  text-white font-semibold py-2 rounded hover:opacity-90 transition">Send</button>
          </form>
          {status && <p className="mt-3 text-sm text-gray-300">{status}</p>}
        </div>

      </div>
    </section>
  );
};

export default ContactForm;
