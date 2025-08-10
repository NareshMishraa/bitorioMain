import Image from "next/image";
import React from "react";
import pic from "../assets/pic.png"

const clients = [
  {
    name: "Angel Rose",
    title: "Creative Manager",
    image: pic,
    quote:
      "There are many variations passages of Lorem Ipsum majority some by words which don't look There are many variations passages of Lorem Ipsum majority some by words which don't look."
  },
  {
    name: "Angel Rose",
    title: "Creative Manager",
    image: pic,
    quote:
      "There are many variations passages of Lorem Ipsum majority some by words which don't look There are many variations passages of Lorem Ipsum majority some by words which don't look."
  },
  {
    name: "Angel Rose",
    title: "Creative Manager",
    image: pic,
    quote:
     "There are many variations passages of Lorem Ipsum majority some by words which don't look There are many variations passages of Lorem Ipsum majority some by words which don't look."
  },
];

const OurClients = () => {
  return (
    <section className="bg-black text-white py-16 px-4 md:px-8 lg:px-16">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#00A3FF]">
        Our Clients
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {clients.map((client, index) => (
          <div
            key={index}
            className="bg-[#0B0F15] border border-blue-600 h-[250] rounded-2xl p-6 flex flex-col items-start text-white hover:shadow-lg transition"
          >
            <div className="flex items-center gap-4 mb-4">
              <Image
                src={client.image}
                alt={client.name}
                width={50}
                height={50}
                className="rounded-full object-cover"
              />
              <div>
                <h3 className="text-lg font-semibold text-[#00A3FF]">{client.name}</h3>
                <p className="text-sm text-gray-400">{client.title}</p>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">{client.quote}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurClients;
