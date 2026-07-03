"use client";

import React from "react";
import { motion } from "framer-motion";

const CircularScrollButton = () => {
  // The text you want wrapped around the circle. 
  // Adding a bullet point or space at the end helps separate the start and end of the loop.
  const text = "SCROLL DOWN TO SEE OUR LATEST WORK • ";

  return (
    <div 
      className="relative flex items-center justify-center w-32 h-32 rounded-full cursor-pointer group"
      // Optional: Add an onClick handler here to actually scroll down when clicked
      onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
    >
      {/* 1. The Continuously Rotating Text */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 8,       // Adjust how fast it spins (lower is faster)
          ease: "linear",    // Ensures a perfectly smooth, endless rotation without pausing
          repeat: Infinity,
        }}
        className="absolute inset-0 w-full h-full text-neutral-900"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
          <defs>
            {/* The invisible circular path the text follows */}
            <path
              id="textPath"
              d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
            />
          </defs>
          <text 
            className="text-[8px] uppercase font-[var(--font-instrument-serif)] tracking-[0.15em] fill-current"
          >
            <textPath href="#textPath" startOffset="0%">
              {text}
            </textPath>
          </text>
        </svg>
      </motion.div>

      {/* 2. The Center Arrow / Dot */}
      <div 
        className="
          absolute flex items-center justify-center 
          w-12 h-12 rounded-full 
          bg-black text-white dark:bg-white dark:text-black 
          transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
          group-hover:scale-110
        "
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="translate-y-[1px]" // Slight optical adjustment to perfectly center the arrow
        >
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <polyline points="19 12 12 19 5 12"></polyline>
        </svg>
      </div>
    </div>
  );
};

export default CircularScrollButton;