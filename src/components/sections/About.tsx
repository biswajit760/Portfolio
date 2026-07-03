"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import Container from "../shared/Container";
import Section from "../shared/Section";
import { useMemo } from "react";
import SectionHeading from "../shared/SectionHeading";

// --- Custom Component for a True Odometer Rolling Digit ---
const RollingDigit = ({ target, direction, delay }: { target: string; direction: "up" | "down"; delay: number }) => {
  const sequence = useMemo(() => {
    const strip = Array.from({ length: 15 }, () => Math.floor(Math.random() * 10));
    return direction === "up" ? [...strip, target] : [target, ...strip];
  }, [target, direction]);

  const distance = `-${sequence.length - 1}em`;
  const initialY = direction === "up" ? "0em" : distance;
  const animateY = direction === "up" ? distance : "0em";

  return (
    <div className="relative h-[1em] overflow-hidden leading-none select-none">
      <motion.div
        initial={{ y: initialY }}
        whileInView={{ y: animateY }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{
          duration: 2.2,             
          ease: "easeInOut" as const,   
          delay: delay,
        }}
        className="flex flex-col"
      >
        {sequence.map((num, i) => (
          <span key={i} className="h-[1em] flex items-center justify-center">
            {num}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

// --- The Parent Counter Component ---
// Don't forget the 'export default' here!
 function OppositeCounter({ value }: { value: string | number }) {
  const chars = String(value).split("");
  
  return (
    <div className="flex pb-1">
      {chars.map((char, i) => {
        if (isNaN(parseInt(char))) {
          return (
            <span key={i} className="h-[1em] leading-none flex items-center">
              {char}
            </span>
          );
        }

        const direction = i % 2 === 0 ? "up" : "down";
        
        return (
          <RollingDigit 
            key={i} 
            target={char} 
            direction={direction} 
            delay={0.2 + i * 0.15} 
          />
        );
      })}
    </div>
  );
}

// --- Staggered Animation Variants for Text ---
const fadeUpContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeInOut" as const },
  },
};

const About = () => {
  return (
    <Section>
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpContainer}
        >
          <SectionHeading 
  eyebrow="About Me" 
  title="Beyond the Screen" 
  className="mb-6" // Keeping your original mb-6 spacing
/>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
            {/* Left Side: Elevated Image Card */}
            <motion.div 
              variants={fadeUpItem}
              className="lg:col-span-5 relative flex justify-center lg:justify-start"
            >
              {/* Continuous subtle floating animation */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full max-w-sm aspect-[4/5] rounded-[2rem] p-2 z-10 flex items-center justify-center"
              >
                <div className="relative w-[19rem] h-[19rem] bg-zinc-200 z-30 rounded-full overflow-hidden transition-all duration-700 ease-in-out grayscale hover:grayscale-0 shadow-2xl">
                  <Image
                    src="/profile.png"
                    alt="Biswajit Mahanty"
                    fill
                    className="object-cover opacity-90 hover:opacity-100 transition-opacity"
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* Right Side: High Contrast Monochromatic Typography */}
            <div className="lg:col-span-7 flex flex-col justify-center z-10 lg:pl-10">
              <motion.h2 
                variants={fadeUpItem}
                className="text-5xl md:text-6xl font-extrabold text-black tracking-tighter leading-[1.05] mb-6"
              >
                I Am <span className="text-zinc-500">Biswajit..</span>
              </motion.h2>

              <motion.div variants={fadeUpItem} className="space-y-5 max-w-2xl">
                <p className="text-[0.9rem] text-zinc-600 leading-relaxed tracking-tight">
                  <span className="text-black font-medium">
                    I build products, not just features. As a Full Stack Developer, I enjoy transforming ideas into meaningful digital experiences
                  </span>{" "}
                  —from understanding user problems and shaping product direction to designing interfaces and developing scalable applications.<br />
                </p>
                <p className="text-[0.9rem] text-zinc-600 leading-relaxed tracking-tight mb-2">
                  <span className="text-black font-medium">
                    I combine frontend craftsmanship, backend engineering to create solutions that are intuitive, performant, and impactful.{" "}
                  </span>
                  My goal is to bridge the gap between business needs and user expectations, turning concepts into products people genuinely enjoy using.
                </p>
              </motion.div>

              {/* The Metrics Row */}
              <motion.div 
                variants={fadeUpItem}
                className="grid grid-cols-3 gap-12 py-8 border-t border-zinc-200 mt-6"
              >
                {[
                  { value: "108", label: "GSSoC Rank" },
                  { value: "03", label: "Production Projects" },
                  { value: "2026", label: "Graduation Year" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="text-4xl font-bold tracking-tight">
                      {/* Calling our custom Opposite Counter here */}
                      <OppositeCounter value={item.value} />
                    </div>
                    <div className="w-10 h-px bg-black my-3" />
                    <p className="text-xs uppercase tracking-widest text-zinc-500">
                      {item.label}
                    </p>
                  </div>
                ))}
              </motion.div>

              {/* Sharp CTA Button - Interactive Underline & Dropping Arrow */}
              <motion.div variants={fadeUpItem} className="mt-8">
                <button className="group flex items-center gap-3 pb-2 cursor-pointer">
                  {/* Text with animated expanding underline */}
                  <span className="relative text-black text-lg font-medium tracking-tight overflow-hidden pb-1">
                    Download Resume
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-black origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                  </span>

                  {/* Sleek dropping arrow container */}
                  <div className="relative overflow-hidden w-6 h-6 flex items-center justify-center">
                    {/* Default Arrow */}
                    <svg
                      className="absolute w-5 h-5 text-black transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[150%]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                    {/* Replacement Arrow sliding in from the top */}
                    <svg
                      className="absolute w-5 h-5 text-zinc-500 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-[-150%] group-hover:translate-y-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>
                </button>
              </motion.div>

            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
};

export default About;