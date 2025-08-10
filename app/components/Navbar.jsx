"use client";

import { useState } from "react";
import Image from "next/image";
import Logo from "../assets/Image.png";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

const navItems = [
  { label: "Services", href: "#" },
  { label: "Industries", href: "#" },
  { label: "Our Work", href: "#" },
  { label: "Platforms", href: "#" },
  { label: "About Us", href: "#" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-gradient-to-r from-[#071225] to-black text-white px-3 sm:px-4 md:px-6 lg:px-14 py-4 z-50">
  <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-3 md:gap-4 lg:gap-6">
    {/* Logo */}
    <Link href="/" className="flex items-center space-x-2">
      <Image src={Logo} alt="Logo" width={28} height={28} />
      <span className="font-semibold text-xs sm:text-sm tracking-wider">BITORIO</span>
    </Link>

    {/* Desktop Nav */}
    <nav className="hidden lg:flex items-center space-x-3 md:space-x-4 lg:space-x-6">
      <Link href="/" className="hover:text-gray-300 transition font-bold">Home</Link>
      {navItems.map((item) => (
        <div key={item.label} className="relative group cursor-pointer">
          <div className="flex items-center space-x-1 hover:text-gray-300 transition">
            <span className="font-bold">{item.label}</span>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
      ))}
    </nav>

    {/* CTA Button */}
    <div className="hidden lg:flex">
      <Link
        href="#"
        className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-1.5 rounded-full font-medium shadow transition"
      >
        Let’s Connect →
      </Link>
    </div>

    {/* Mobile Menu Button */}
    <button
      onClick={() => setMenuOpen(!menuOpen)}
      className="lg:hidden text-white p-1"
    >
      {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
    </button>
  </div>

  {/* Mobile Menu */}
  {menuOpen && (
    <div className="lg:hidden mt-3 space-y-3 px-3 pb-4 border-t border-white/10 text-sm">
      <Link href="/" className="block hover:text-gray-300">Home</Link>
      {navItems.map((item) => (
        <Link key={item.label} href={item.href} className="block hover:text-gray-300">
          {item.label}
        </Link>
      ))}
      <Link
        href="#"
        className="inline-block mt-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-3 py-1.5 rounded-full font-medium shadow transition"
      >
        Let’s Connect →
      </Link>
    </div>
  )}
</header>

  );
}
