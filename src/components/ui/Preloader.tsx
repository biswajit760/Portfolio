"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [textIndex, setTextIndex] = useState(0);

  // Highly personalized, developer-focused loading sequence
  const loadingMessages = [
    "Initializing full-stack environment...",
    "Booting Next.js & TypeScript core...",
    "Loading Samagam event modules...",
    "Mounting Tokri e-commerce services...",
    "Waking up CareerSync AI engines...",
    "System ready. Welcome, Biswajit."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Wait briefly at 100% to let the final "Welcome" message linger
          setTimeout(() => {
            onComplete();
          }, 800);
          return 100;
        }
        return prev + Math.floor(Math.random() * 12) + 2;
      });
    }, 100); 

    return () => clearInterval(interval);
  }, [onComplete]);

  // Sync messages with progress
  useEffect(() => {
    if (progress >= 15 && progress < 35) setTextIndex(1);
    if (progress >= 35 && progress < 55) setTextIndex(2);
    if (progress >= 55 && progress < 75) setTextIndex(3);
    if (progress >= 75 && progress < 99) setTextIndex(4);
    if (progress === 100) setTextIndex(5);
  }, [progress]);

  // Number of interlocking shutters for the reveal animation
  const columns = 5;

  return (
    <>
      {/* 1. The Interlocking Shutter Background */}
      <div className="fixed inset-0 z-[9998] flex pointer-events-none">
        {Array.from({ length: columns }).map((_, i) => {
          // Even columns slide up, Odd columns slide down
          const exitDirection = i % 2 === 0 ? "-100vh" : "100vh";
          
          return (
            <motion.div
              key={i}
              className="h-full w-full bg-zinc-950"
              initial={{ y: 0 }}
              exit={{
                y: exitDirection,
                transition: {
                  duration: 0.9,
                  ease: [0.76, 0, 0.24, 1], // Premium cinematic ease
                  delay: i * 0.08,          // Staggered delay for the wave effect
                },
              }}
            />
          );
        })}
      </div>

      {/* 2. The Content Overlay */}
      <motion.div
        // The text and numbers fade out instantly before the shutters open
        exit={{ opacity: 0, transition: { duration: 0.3 } }}
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center text-white pointer-events-none"
      >
        <div className="flex w-full max-w-sm flex-col justify-center px-6">
          
          {/* Top Row: System Tag and Percentage */}
          <div className="flex items-end justify-between border-b border-zinc-800 pb-4">
            <span className="font-mono text-xs tracking-[0.3em] text-zinc-500 mb-2">
              SYS.BOOT
            </span>
            <span className="font-[var(--font-instrument-serif)] text-7xl leading-none text-zinc-100">
              {progress}%
            </span>
          </div>

          {/* Bottom Row: Blinking Cursor and Terminal Text */}
          <div className="mt-6 flex items-center gap-4">
            <motion.div
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
              className={`h-3 w-3 ${progress === 100 ? 'bg-green-500' : 'bg-zinc-100'}`}
            />
            <span className={`font-mono text-[10px] uppercase tracking-widest ${progress === 100 ? 'text-green-500' : 'text-zinc-400'}`}>
              {loadingMessages[textIndex]}
            </span>
          </div>

        </div>
      </motion.div>
    </>
  );
}