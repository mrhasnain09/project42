"use client";

import React from "react";
import Link from "next/link";

const HomePage: React.FC = () => {
  return (
    <main className="min-h-screen bg-blue-500 via bg-yellow-500 text-gray-900 flex flex-col">
      
      {/* Header */}
      <header className="w-full bg-white shadow-md py-4 px-8 flex justify-center space-x-12 relative">
        <Link 
          href="/" 
          className="text-lg font-semibold text-blue-600 hover:text-blue-800 transform hover:-rotate-3 transition"
        >
          Home
        </Link>
        <Link 
          href="/about" 
          className="text-lg font-semibold text-blue-600 hover:text-blue-800 transform hover:rotate-3 transition"
        >
          About
        </Link>
      </header>

      {/* Main Content */}
      <section className="flex-1 flex flex-col items-center justify-start text-center px-6 py-12">
        
        {/* Welcome Heading */}
        <h1 className="text-4xl font-bold text-gray-800 mb-6">
          Welcome to Our Construction Store
        </h1>

        {/* Contact Button */}
        <Link 
          href="/contact" 
          className="mb-10 px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          Contact Us
        </Link>

        {/* Picture */}
        <div className="w-80 h-56 rounded-xl overflow-hidden shadow-md border mb-8">
          <img
            src="core.jpg" // 👈 apni image ko public folder me dal kar path update karein
            alt="Construction"
            className="w-full h-full object-cover"
          />
        </div>

        {/* English Text */}
        <p className="text-lg text-gray-700 max-w-2xl leading-relaxed">
          We provide the best quality construction materials to build your dream projects. 
          From cement to steel, we ensure durability, trust, and excellence in every product.
        </p>
      </section>
    </main>
  );
};

export default HomePage;
