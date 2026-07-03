"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title?: string;
  align?: "left" | "center";
  className?: string;
}

const SectionHeading = ({ eyebrow = "", title = "", align = "left", className = "mb-4" }: SectionHeadingProps) => {
  const alignmentClass = align === "center" ? "items-center text-center" : "items-start text-left";

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06, 
        delayChildren: 0.1,
      },
    },
  };

  const elementVariants: Variants = {
    hidden: { opacity: 0, y: "0.4em", filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: "0em",
      filter: "blur(0px)",
      transition: { duration: 0.9, ease: "easeInOut" as const },
    },
  };

  const eyebrowVariants: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  const words = title.split(" ");

  return (
    <div className={`flex flex-col ${alignmentClass} ${className}`}>
      {/* The Eyebrow */}
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-10%" }}
        variants={eyebrowVariants}
        className="mb-3 text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-gray-500"  
      >
        {eyebrow}
      </motion.span>

      {/* The Main Heading */}
      <motion.h2
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        exit="hidden"
        viewport={{ once: false, margin: "-10%" }}
        // Removed text-gray-900 from the parent so we can control child colors
        className="font-[var(--font-instrument-serif)] text-4xl md:text-5xl lg:text-6xl tracking-tighter leading-[1.1] antialiased text-balance pb-1"
      >
        {words.map((word, index) => {
          // Check if this is the final word in the string
          const isLastWord = index === words.length - 1;
          
          return (
            <span key={index} className="inline-block overflow-hidden mr-[0.25em] last:mr-0">
              <motion.span
                variants={elementVariants}
                // Apply dark slate to normal words, and a lighter slate/gray to the final word
                className={`inline-block will-change-transform ${isLastWord ? 'text-gray-400' : 'text-gray-900'}`}
              >
                {word}
              </motion.span>
            </span>
          );
        })}
      </motion.h2>
    </div>
  );
};

export default SectionHeading;