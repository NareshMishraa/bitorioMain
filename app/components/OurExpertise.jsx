import Image from "next/image";
import React from "react";
import blockchain1 from "../assets/expertise2.png";
import techstack1 from "../assets/expertise1.png";

const OurExpertise = () => {
  return (
    <div className="bg-black text-white py-16 px-6">
  <h2 className="text-center text-3xl font-bold text-sky-500 mb-12">
    Our Expertise
  </h2>

  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
    {/* Card 1 */}
    <div className="rounded-2xl p-8 bg-gradient-to-br from-black/60 to-sky-900/40 backdrop-blur-md border border-white/10 shadow-lg">
      <h3 className="text-2xl font-semibold mb-2">
        Custom Token Development & Go-To-Market
      </h3>
      <p className="text-gray-300 mb-6">
        Launch Your Crypto Vision with Confidence
      </p>
      <div className="flex flex-wrap gap-3">
        {[
          "Whitepaper",
          "Concept & Design",
          "Post Launch",
          "Launch Support",
          "Cloud Deployment",
          "Multi Chain Token",
          "Marketing",
          "Smart Contract"
        ].map((tag, idx) => (
          <span
            key={idx}
            className="bg-black/40 backdrop-blur-sm border border-white/10 text-sm px-4 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>

    {/* Card 2 */}
    <div className="rounded-2xl p-8 bg-gradient-to-br from-black/60 to-sky-900/40 backdrop-blur-md border border-white/10 shadow-lg">
      <h3 className="text-2xl font-semibold mb-2">
        Custom Software & SaaS Development
      </h3>
      <p className="text-gray-300 mb-6">
        Crafting tomorrow's digital landscape today
      </p>
      <div className="flex flex-wrap gap-3">
        {[
          "Artificial Intelligence",
          "Web & Saas",
          "DevOps",
          "Cloud Native Architecture",
          "CI/CD",
          "Node.js",
          "Microservices & API",
          "App Development"
        ].map((tag, idx) => (
          <span
            key={idx}
            className="bg-black/40 backdrop-blur-sm border border-white/10 text-sm px-4 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
</div>

  );
};

export default OurExpertise;
