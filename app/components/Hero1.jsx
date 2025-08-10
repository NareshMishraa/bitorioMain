"use client";

import React from "react";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import slowmo from "../assets/slow_motion.png";
import glass from "../assets/glass.png";
import home from "../assets/Home.png";
import { motion } from "framer-motion"

// Dynamically import Spline (SSR off)
const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
});

export default function Hero1() {
  return (
    <section className="px-4 sm:px-6 lg:px-12 bg-gradient-to-br from-[#0e0f2c] to-black ">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 items-center gap-12 sm:py-[20] md:py-[10] lg:py-[35] ">

        {/* Left Content */}
        <div className="text-white space-y-6 text-center lg:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Engineering the Future <br />
            with, <span className="text-blue-400">Software</span>, <br />
            <span className="text-blue-500">Blockchain & AI</span>
          </h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-xl mx-auto lg:mx-0">
            Bitorio Tech is a full-stack technology company delivering blockchain development, AI/ML automation, and custom software development services to startups, scaleups, and enterprises. Whether you're building a decentralized exchange (DEX), launching a token, or scaling a cloud-native SaaS product, we provide secure, scalable, and SEO-optimized digital solutions.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4">
            {/* Primary Gradient Button */}
            <button className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-800  text-white font-extrabold px-6 py-3 rounded-full flex items-center gap-2 transition-all duration-300 transform hover:scale-[2.05] shadow-md hover:shadow-xl">
              Get in Touch <ArrowRight size={18} />
            </button>

            {/* Outline Button */}
            <button className="text-white flex items-center gap-2 border border-white/20 hover:border-blue-400 px-5 py-3 rounded-full font-extabold transition-all transform hover:scale-105 hover:bg-white/10 shadow-md hover:shadow-lg">
              <Image
                src={slowmo}
                alt="Demo Icon"
                width={24}
                height={24}
                className="w-6 h-6 object-contain"
              />
              Book a Demo
            </button>

          </div>
        </div>

        {/* Right Visual - Only on Large Screens */}
        <div className="flex justify-center items-center hidden md:flex">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: 5,
              ease: "linear"
            }}
          >
            <Image
              src={home}
              alt="HOME"
              width={400}   // smaller size
              height={366}
              className="object-contain"
            />
          </motion.div>
        </div>

      </div>
    </section>

  );
}
