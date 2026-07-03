"use client";
import Image from "next/image";

import React from "react";
import { motion } from "framer-motion";
import {
  LayoutTemplate,
  Server,
  Database,
  Component,
  Layers,
  Braces,
  Palette,
  AppWindow,
  Box,
  Terminal,
  Network,
  Cpu,
  Lock,
  Cloud,
  HardDrive,
  Workflow,
  Globe,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionHeading from "../shared/SectionHeading";

// --- Domain-Specific Tech Stack ---
const frontendSkills = [
  { name: "React", icon: "/skills/react_light.svg" },
  { name: "Next.js", icon: "/skills/nextjs.svg" },
  { name: "TypeScript", icon: "/skills/typescript.svg" },
  { name: "Tailwind CSS", icon: "/skills/tailwindcss.svg" },
];

const backendSkills = [
  { name: "Node.js", icon: "/skills/nodejs.svg" },
  { name: "Express.js", icon: "/skills/expressjs.svg" },
  { name: "Cpp", icon: "/skills/Cpp.svg" },
  { name: "JavaScript", icon: "/skills/js.svg" },
];

const toolsAndInfra = [
  { name: "Git", icon: "/skills/git.svg" },
  { name: "GitHub", icon: "/skills/github_light.svg" },
  { name: "MongoDB", icon: "/skills/mongodb.svg" },
  { name: "Vercel", icon: "/skills/vercel.svg" },
  { name: "MySql", icon: "/skills/mysql.svg" },
];

// --- Sub-components ---

const TechCard = ({
  name,
  icon,
}: {
  name: string;
  icon: string;
}) => (
  <div className="group flex w-full items-center gap-4 rounded-sm border border-zinc-300 bg-white p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-zinc-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
    
    <div className="flex h-10 w-10 shrink-0 items-center justify-center">
      <Image
        src={icon}
        alt={name}
        width={24}
        height={24}
        className="object-contain"
      />
    </div>

    <span className="text-[15px] font-medium tracking-tight text-zinc-800">
      {name}
    </span>
  </div>
);

// We extracted the column logic so we can attach a fixed header to each one individually
type SkillItem = {
  name: string;
  icon: string;
};

interface TechColumnProps {
  title: string;
  icon: LucideIcon;
  items: SkillItem[];
  direction?: "up" | "down";
  speed?: number;
}

const TechColumn = ({ title, icon: HeaderIcon, items, direction = "up", speed = 25 }: TechColumnProps) => {
  const duplicatedItems = [...items, ...items, ...items];

  return (
    <div className="flex h-full flex-col">
      {/* 1. Fixed Header */}
      <div className="mb-6 flex items-center gap-3 px-2">
        <div className="flex items-center justify-center rounded-lg bg-zinc-100 p-3 text-zinc-600">
          <HeaderIcon size={18} strokeWidth={2} />
        </div>
        <span className="text-md font-semibold uppercase tracking-wider text-zinc-900">
          {title}
        </span>
      </div>

      {/* 2. Scrolling Container (with localized fade masks) */}
      <div className="relative w-full flex-1 overflow-hidden">
        {/* Localized Edge Fade Masks */}
        <div className="pointer-events-none absolute left-0 right-0 top-0 z-10 h-24 bg-gradient-to-b from-white to-transparent" />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-24 bg-gradient-to-t from-white to-transparent" />

        <motion.div
          className="flex flex-col gap-4"
          animate={{
            y: direction === "up" ? ["0%", "-33.33%"] : ["-33.33%", "0%"],
          }}
          transition={{
            duration: speed,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {duplicatedItems.map((tech, idx) => (
            <TechCard
  key={`${tech.name}-${idx}`}
  name={tech.name}
  icon={tech.icon}
/>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

// --- Main Section ---

export default function Skills() {
  return (
    <section className="relative w-full bg-white px-6 py-24 md:px-12 lg:px-24 ">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-8 overflow-hidden">
          
          {/* LEFT SIDE: Completely Static & Sticky */}
          <div className="z-10 flex flex-col lg:col-span-4">
  <SectionHeading 
    eyebrow="Skills" 
    title="Technical Arsenal" 
    className="mb-6" // Reduces the bottom margin so the paragraph sits nicely below it
  />
  
  <p className="max-w-sm text-lg font-light leading-relaxed text-gray-500">
    Specialized in architecting high-performance web applications across the modern TypeScript ecosystem.
  </p>
</div>
          {/* RIGHT SIDE: Columns with Fixed Headers & Auto-Scroll Animation */}
          <div className="h-[650px] w-full lg:col-span-8 lg:pl-10">
            <div className="grid h-full grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
              
              <TechColumn 
                title="Frontend" 
                icon={LayoutTemplate} 
                items={frontendSkills} 
                direction="up" 
                speed={20} 
              />
              
              <TechColumn 
                title="Backend" 
                icon={Server} 
                items={backendSkills} 
                direction="down" 
                speed={40} 
              />
              
              <TechColumn 
                title="Database and Tools" 
                icon={Database} 
                items={toolsAndInfra} 
                direction="up" 
                speed={25} 
              />

            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}