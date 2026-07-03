"use client";

import { motion, Variants } from "framer-motion";
import { Trophy, Terminal, Code2, GitMerge, ArrowUpRight } from "lucide-react";
import Container from "../shared/Container";
import Section from "../shared/Section";

const stats = [
  { value: "108", label: "GSSoC Rank", icon: Trophy },
  { value: "2+", label: "Internships", icon: Terminal },
  { value: "5+", label: "Hackathons", icon: Code2 },
  { value: "4+", label: "Full-Stack Apps", icon: GitMerge },
];

const experiences = [
  {
    id: "smaranai",
    span: "col-span-1 md:col-span-2",
    role: "Full Stack Developer Intern",
    company: "SmaranAI",
    date: "Oct 2025 - Nov 2025",
    description: "Refactored authentication systems and worked on production-grade AI products using React and Supabase to optimize the modern web stack for scale.",
  },
  {
    id: "gssoc",
    span: "col-span-1",
    role: "Open Source Contributor",
    company: "GirlScript Summer of Code",
    date: "2024 - 2025",
    description: "Ranked 108 among over 5,000 participants, shipping code to multiple open-source repositories and collaborating with global developers.",
  },
  {
    id: "hackathons",
    span: "col-span-1",
    role: "Competitive Development",
    company: "Hackatron 3.0",
    date: "2024 - Present",
    description: "Led Team codeBusters, cleared intense screening rounds, and thrived in high-pressure, rapid development environments.",
  },
  {
    id: "edunet",
    span: "col-span-1 md:col-span-2",
    role: "Front-End Web Dev Intern",
    company: "Edunet Foundation",
    date: "Aug 2025 - Sep 2025",
    description: "Built responsive, industry-standard web interfaces and reusable UI components in collaboration with AICTE & IBM SkillsBuild.",
  }
];

// --- PREMIUM ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const rollingTextReveal: Variants = {
  hidden: { y: "120%", rotate: 4, opacity: 0 },
  visible: { 
    y: "0%", 
    rotate: 0, 
    opacity: 1,
    transition: { type: "spring" as const, damping: 25, stiffness: 120, duration: 0.8 } 
  }
};

const fadeUpSpring: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring" as const, damping: 20, stiffness: 100 } 
  }
};

const EditorialImpact = () => {
  return (
    <Section id="impact" className="bg-[#FAF9F6] py-24 md:py-32 text-zinc-900 selection:bg-zinc-900 selection:text-[#FAF9F6]">
      <Container>
        
        {/* EDITORIAL MASTHEAD */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px" }}
          className="mb-16 md:mb-18"
        >
          <div className="overflow-hidden mb-6">
            <motion.p variants={rollingTextReveal} className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500">
              Milestones & Output
            </motion.p>
          </div>
          <div className="overflow-hidden">
            <motion.h2 
              variants={rollingTextReveal} 
              className="font-(--font-instrument-serif) text-7xl leading-[0.85] tracking-tighter md:text-7xl"
            >
              THE RECORD.
            </motion.h2>
          </div>
        </motion.div>

        {/* STATS TICKER - Fixed Visibility: High contrast borders & robust animation */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-20 grid grid-cols-2 border-y border-zinc-900 md:grid-cols-4"
        >
          {stats.map((stat, i) => (
            <div 
              key={stat.label} 
              className={`flex flex-col gap-3 p-8 md:p-10 ${i !== stats.length - 1 ? "border-zinc-900 max-md:odd:border-r md:border-r" : ""} ${i < 2 ? "max-md:border-b border-zinc-900" : ""}`}
            >
              <stat.icon size={24} strokeWidth={1.5} className="mb-2 text-zinc-900" />
              <h3 className="font-(--font-instrument-serif) text-3xl leading-none tracking-tight md:text-4xl text-zinc-900">
                {stat.value}
              </h3>
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-600">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* EDITORIAL GRID CARDS - Restored contrast */}
        <div className="overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-900">
          <div className="grid grid-cols-1 gap-px md:grid-cols-2">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                variants={fadeUpSpring}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "0px" }}
                transition={{ delay: index * 0.1 }}
                className={`group relative flex flex-col justify-between bg-[#FAF9F6] p-10 md:p-14 hover:bg-white transition-colors duration-500 ${exp.span}`}
              >
                {/* Meta Header */}
                <div className="mb-16 flex flex-col justify-between gap-4 border-b border-zinc-200 pb-8 sm:flex-row sm:items-start">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-900">
                    {exp.role}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                    {exp.date}
                  </span>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="mb-6 font-(--font-instrument-serif) text-5xl leading-[1.1] tracking-tight text-zinc-900 md:text-6xl">
                    {exp.company}
                  </h3>
                  <p className="max-w-xl text-lg font-light leading-relaxed text-zinc-600">
                    {exp.description}
                  </p>
                </div>

                {/* Hover Interaction Element */}
                <div className="absolute bottom-10 right-10 flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 bg-white opacity-0 shadow-sm transition-all duration-500 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100 group-hover:border-zinc-900">
                  <ArrowUpRight size={20} strokeWidth={1.5} className="text-zinc-900 transition-transform duration-500 group-hover:rotate-12" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </Container>
    </Section>
  );
};

export default EditorialImpact;