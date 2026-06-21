import React from "react";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";

const Navbar = () => {
    const navRef = useRef();

//   useEffect(() => {
//     gsap.from(navRef.current, {
//       y: -50,
//       opacity: 0,
//       duration: 1,
//       ease: "power3.out",
//     });
//   }, []);
  return (
    <nav ref={navRef} className="w-full border-b border-gray-800 px-8 py-5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
  ProfileForge AI
</h1>
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8 text-gray-300 font-medium">
          <a
            href="#"
            className="hover:text-white transition duration-300"
          >
            Home
          </a>

          <a
            href="#features"
            className="hover:text-white transition duration-300"
          >
            Features
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition duration-300"
          >
            GitHub
          </a>
        </div>

        {/* CTA Button */}
        <button className="bg-white text-black px-5 py-2 rounded-xl font-medium hover:scale-105 transition duration-300">
          Try Now
        </button>
      </div>
    </nav>
  );
};

export default Navbar;