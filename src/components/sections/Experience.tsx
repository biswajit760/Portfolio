"use client";

import { motion, useScroll, useTransform, useSpring, Variants } from "framer-motion";
import { useRef } from "react";
import Container from "../shared/Container";
import Section from "../shared/Section";
import SectionHeading from "../shared/SectionHeading";

const education = [
  {
    year: "2023",
    period: "2023 — 2026",
    title: "Bachelor of Computer Applications",
    subtitle: "Computer Applications",
    institution: "Netaji Subhas University",
    description:
      "Building a strong foundation in full stack development, software engineering, databases, data structures, and modern web technologies while developing real-world projects and product-focused applications.",
    tags: [
      "Full Stack Development",
      "Software Engineering",
      "Data Structures",
      "DBMS",
    ],
  },
  {
    year: "2021",
    period: "2021 — 2023",
    title: "Higher Secondary Education",
    subtitle: "PCMB (Physics, Chemistry, Mathematics & Biology)",
    institution: "Karim City College",
    description:
      "Developed analytical thinking, mathematical reasoning, and problem-solving skills that laid the foundation for my engineering and programming journey.",
    tags: [
      "Mathematics",
      "Physics",
      "Analytical Thinking",
      "Problem Solving",
    ],
  },
  {
    year: "2020",
    period: "2020 — 2021",
    title: "Secondary School Education",
    subtitle: "General Education",
    institution: "Amar Jyoti High School",
    description:
      "Built strong academic fundamentals, discipline, and curiosity for technology that continue to support my continuous learning journey.",
    tags: [
      "Foundation",
      "Discipline",
      "Continuous Learning",
    ],
  },
];

// Strict Animation Variants
const rowContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const dotReveal: Variants = {
  hidden: { scale: 0, opacity: 0, backgroundColor: "#fff" },
  visible: { 
    scale: 1, 
    opacity: 1, 
    backgroundColor: "#18181b", // Zinc-900 fill when active
    transition: { 
      type: "spring" as const, // Changed from easeOut to spring for a natural "pop"
      stiffness: 300,
      damping: 20
    } 
  }
};

const contentReveal: Variants = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: "easeInOut" as const } 
  }
};

const tagReveal = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" as const } 
  }
};

export default function Education() {
  const containerRef = useRef(null);

  // The raw scroll tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  // THE MAGIC: Add physics to the scroll progress
  // This absorbs harsh scroll jumps and creates a fluid, trailing momentum
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100, // How tightly it follows the scroll (lower = more trailing)
    damping: 30,    // How quickly it settles (prevents bouncing)
    restDelta: 0.001
  });

  // Map the smooth progress instead of the raw scrollYProgress
  const lineHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);
  const playheadOpacity = useTransform(smoothProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]);

  return (
    <Section>
      <Container>
        {/* Header Section */}
        <SectionHeading 
  eyebrow="Background" 
  title="Education & Experience" 
  className='mb-20'
/>  

        {/* Timeline Section */}
        <div ref={containerRef} className="relative mx-auto max-w-5xl">
          {/* Background static track */}
          <div className="absolute bottom-0 left-[7px] top-0 w-[1px] bg-zinc-200/60 md:left-[25%]" />
          
          {/* Animated active line with glowing playhead */}
          <motion.div 
            style={{ height: lineHeight }}
            className="absolute left-[7px] top-0 z-10 w-[1px] origin-top bg-zinc-900 md:left-[25%]" 
          >
            <motion.div 
              style={{ opacity: playheadOpacity }}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2"
            >
              <div className="absolute inset-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-900/40 blur-[4px]" />
              <div className="relative h-1.5 w-1.5 rounded-full bg-white ring-2 ring-zinc-900" />
            </motion.div>
          </motion.div>

          <div className="flex flex-col gap-32 pb-24">
            {education.map((item) => (
              <motion.div
                key={item.year}
                variants={rowContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "0px 0px -50% 0px" }}
                className="relative grid gap-12 md:grid-cols-[25%_1fr] md:gap-16"
              >
                {/* Active Anchor Dot */}
                <motion.div 
                  variants={dotReveal}
                  className="absolute left-[3.5px] top-[35px] z-20 h-2 w-2 rounded-full ring-2 ring-zinc-300 md:left-[calc(25%-4.5px)]" 
                />

                {/* Left Column: Year & Period */}
                <motion.div
                  variants={contentReveal}
                  className="pl-12 md:pl-0 md:pr-12 md:text-right"
                >
                  <div className="sticky top-40">
                    <h3 className="font-[var(--font-instrument-serif)] text-5xl font-medium tracking-tight text-zinc-300 transition-colors duration-500 hover:text-zinc-900 md:text-7xl">
                      {item.year}
                    </h3>
                    <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-zinc-400">
                      {item.period}
                    </p>
                  </div>
                </motion.div>

                {/* Right Column: Editorial Content */}
                <div className="group pl-12 md:pl-8">
                  <motion.div variants={contentReveal}>
                    <h3 className="text-3xl font-medium tracking-tight text-zinc-900 md:text-5xl">
                      {item.title}
                    </h3>

                    <div className="mt-4 flex items-center gap-4">
                      <span className="text-sm font-semibold tracking-wide text-zinc-900">
                        {item.institution}
                      </span>
                      <span className="h-px w-8 bg-zinc-300" />
                      <span className="text-sm italic text-zinc-500">
                        {item.subtitle}
                      </span>
                    </div>

                    <p className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-zinc-500">
                      {item.description}
                    </p>
                  </motion.div>

                  {/* Tags */}
                  <div className="mt-10 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <motion.span
                        variants={tagReveal}
                        key={tag}
                        className="rounded-full border border-zinc-200/60 bg-transparent px-4 py-2 text-xs font-medium tracking-wide text-zinc-500 transition-all duration-300 hover:border-zinc-900 hover:text-zinc-900"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}