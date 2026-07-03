"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    title: "CareerSync",
    category: "AI Integration",
    description: "AI-powered career platform that analyzes resumes, provides ATS insights, and recommends relevant jobs using intelligent matching algorithms.",
    image: "/project1st.png", // Update paths if needed
    liveUrl: "#",
    technologies: ["Next.js", "TypeScript", "MongoDB", "Gemini AI"],
    brandColor: "#10B981", // Emerald Glow
  },
  {
    title: "Samagam",
    category: "Event Management",
    description: "Modern event management platform enabling users to create events, manage registrations, purchase tickets, and track event analytics.",
    image: "/event.avif",
    liveUrl: "#",
    technologies: ["Next.js", "Clerk", "Stripe", "Tailwind CSS"],
    brandColor: "#3B82F6", // Blue Glow
  },
  {
    title: "Tokri",
    category: "E-Commerce",
    description: "Full-stack sustainable grocery e-commerce platform featuring authentication, cart management, product catalog, secure payments, and admin controls.",
    image: "/tokri.jpg",
    liveUrl: "#",
    technologies: ["React", "Node.js", "MongoDB", "Cloudinary"],
    brandColor: "#F59E0B", // Amber Glow
  },
];

const FeaturedProjects = () => {
  const targetRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: targetRef });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    restDelta: 0.001,
  });

  const x = useTransform(
    smoothProgress,
    [0, 1],
    ["0%", `-${projects.length * 100}vw`]
  );

  return (
    // Restored the deep dark background
    <section ref={targetRef} className="relative h-[500vh] bg-zinc-950" id="projects">
      
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
        
        {/* NEW: Locked Section Heading mirroring your universal pattern (Dark Mode Variant) */}
        <div className="absolute top-12 left-6 z-50 md:top-16 md:left-20">
          <div className="flex flex-col items-start text-left">
            <span className="mb-2 text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Portfolio
            </span>
            <h2 className="font-[var(--font-instrument-serif)] text-4xl md:text-5xl tracking-tighter leading-[1.1] antialiased text-balance text-white pb-1">
              Featured <span className="text-zinc-500">Projects</span>
            </h2>
          </div>
        </div>

        <motion.div style={{ x }} className="flex">
          {projects.map((project, index) => {
            const words = project.title.split(" ");
            const lastWord = words.pop();
            const firstPart = words.join(" ");

            return (
              <div
                key={project.title}
                className="relative flex h-screen w-screen items-center justify-center p-6 pb-5 md:p-20 mt-16"
              >
                {/* Partition line */}
                <div className="absolute right-0 top-1/2 z-0 h-[75vh] w-[2px] -translate-y-1/2 bg-gradient-to-b from-transparent via-zinc-800 to-transparent" />

                <div className="relative z-10 flex h-full w-full max-w-[92rem] flex-col items-center justify-between gap-10 lg:flex-row lg:gap-24 pt-16 lg:pt-0 mt-8">
                  
                  {/* Left Column: Dark Mode SaaS Mockup + Scroll Animation */}
                  <motion.div 
                    initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: false, amount: 0.4 }} // Triggers when 40% of the element is visible
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="group relative h-[40vh] w-[45%] shrink-0 lg:h-[50vh]"
                  >
                    
                    {/* The Ambient Brand Glow */}
                    <div
                      style={{ backgroundColor: project.brandColor }}
                      className="absolute inset-0 -m-4 rounded-[3rem] blur-[80px] opacity-20 transition-opacity duration-500 group-hover:opacity-40"
                    />

                    {/* Dark Mode Browser Frame */}
                    <div className="relative h-full w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 shadow-2xl transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
                      <div className="flex h-10 w-full items-center gap-2 border-b border-zinc-800 bg-zinc-950/50 px-4">
                        <div className="h-2.5 w-2.5 rounded-full bg-zinc-700 transition-colors group-hover:bg-rose-400" />
                        <div className="h-2.5 w-2.5 rounded-full bg-zinc-700 transition-colors group-hover:bg-amber-400" />
                        <div className="h-2.5 w-2.5 rounded-full bg-zinc-700 transition-colors group-hover:bg-emerald-400" />
                      </div>
                      <div className="relative h-[calc(100%-2.5rem)] w-full bg-zinc-950">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover object-top opacity-80 transition-opacity duration-500 group-hover:opacity-100"
                        />
                      </div>
                    </div>
                  </motion.div>

                  {/* Right Column: Text Layout + Staggered Scroll Animation */}
                  <motion.div 
                    initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }} // Slight delay after the image
                    className="flex w-full flex-col justify-center lg:w-[55%]"
                  >
                    
                    <div className="mb-8 flex items-center gap-4">
                      <span className="font-mono text-sm font-medium text-zinc-500">
                        0{index + 1}
                      </span>
                      <span className="h-px w-12 bg-zinc-700" />
                      <span className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
                        {project.category}
                      </span>
                    </div>
                    
                    {/* Dynamic Two-Tone Title */}
                    <h3 className="font-[var(--font-instrument-serif)] text-7xl leading-[0.9] tracking-tighter text-white md:text-8xl lg:text-[6rem]">
                      {firstPart && <span>{firstPart} </span>}
                      <span className="text-zinc-500">{lastWord}</span>
                    </h3>
                    
                    <p className="mt-8 max-w-xl text-balance text-lg font-light leading-relaxed text-zinc-300 md:text-lg">
                      {project.description}
                    </p>

                    <div className="mt-12 flex flex-wrap gap-3">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-zinc-800 bg-transparent px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-zinc-400 transition-colors hover:border-zinc-600 hover:text-zinc-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-16">
                      <Link
                        href={project.liveUrl}
                        className="group flex w-fit items-center gap-4"
                      >
                        <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-zinc-700 bg-transparent text-white transition-all duration-500 ease-out group-hover:border-white group-hover:bg-white group-hover:text-black">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            <line x1="7" y1="17" x2="17" y2="7"></line>
                            <polyline points="7 7 17 7 17 17"></polyline>
                          </svg>
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400 transition-colors duration-500 group-hover:text-white">
                          View Live Project
                        </span>
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </div>
            );
          })}

          {/* Final 'View All Projects' Panel - Dark Theme with Animation */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex h-screen w-screen items-center justify-center p-6 pb-8 md:p-20"
          >
            <div className="flex flex-col items-center justify-center gap-10 text-center">
              <h3 className="font-[var(--font-instrument-serif)] text-5xl leading-[0.9] tracking-tighter text-white md:text-7xl">
                Ready to see <span className="text-zinc-500">more?</span>
              </h3>
              <Link
                href="/projects"
                className="group relative flex items-center gap-4 overflow-hidden rounded-full border border-zinc-700 bg-transparent px-8 py-4 transition-all duration-500 ease-out hover:border-white hover:bg-white"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300 transition-colors duration-500 group-hover:text-black">
                  View All Projects
                </span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-300 transition-all duration-500 ease-out group-hover:translate-x-1 group-hover:text-black">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProjects;