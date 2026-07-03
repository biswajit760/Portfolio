'use client';

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { TextPlugin } from "gsap/TextPlugin";
import Container from "../shared/Container";
import Section from "../shared/Section";
import CircularScrollButton from "../ui/CircularScrollButton";

gsap.registerPlugin(useGSAP, TextPlugin);

const Hero = () => {
  const container = useRef(null);

  useGSAP(() => {
    // 1. Premium Slow-Easing Timeline
    const tl = gsap.timeline({ defaults: { ease: "power4.inOut" } });

    // Initial States
    gsap.set(".mask-text", { y: "120%" }); 
    gsap.set(".reveal-item", { y: 24, opacity: 0 });
    gsap.set(".reveal-img-container", { scale: 0.95, opacity: 0, y: 30 });
    gsap.set(".reveal-img", { scale: 1.1 }); 
    gsap.set(".counter", { innerText: 0 });

    // Entrance Animation
    tl.to(".mask-text", {
      y: "0%",
      duration: 1.6,
      stagger: 0.1,
    })
    .to(".reveal-img-container", {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 1.5,
    }, "-=1.2")
    .to(".reveal-img", {
      scale: 1,
      duration: 1.5,
    }, "-=1.5")
    .to(".reveal-item", {
      y: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.08,
    }, "-=1.2")
    .to(".counter", {
      innerText: (index: number, target: HTMLElement) => target.getAttribute("data-target") || "0",
      duration: 2,
      snap: { innerText: 1 },
      ease: "power3.out",
      stagger: 0.1,
    }, "-=1");

    // Dynamic Typing
    const words = ["Developer", "Engineer", "Creator"];
    let cursorTl = gsap.timeline({ repeat: -1, delay: 2.5 });
    
    words.forEach((word) => {
      let wordTl = gsap.timeline({ repeat: 1, yoyo: true, repeatDelay: 2.5 });
      wordTl.to(".dynamic-text", {
        duration: 0.8,
        text: word,
        ease: "none"
      });
      cursorTl.add(wordTl);
    });

  }, { scope: container });

  return (
    <Section className="bg-[#FAFAFA] overflow-hidden text-[#111111] font-sans selection:bg-[#EAEAEA]">
      <Container className="relative">
        
        {/* FIX 1: Added lg:-mt-12 to reduce the top empty space overall */}
        <div ref={container} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center lg:-mt-12">
          
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-5 flex flex-col order-2 lg:order-1 z-10">
            <h1 className="text-[3.5rem] md:text-6xl lg:text-[5rem] font-n leading-[1.05] tracking-tighter mb-8">
              <div className="overflow-hidden pb-1">
                <span className="block mask-text">Hello, I'm</span>
              </div>
              <div className="overflow-hidden pb-1">
                <span className="block mask-text">Biswajit, a</span>
              </div>
              <div className="overflow-hidden pb-1 flex items-center">
                <span className="block mask-text text-[#666666] dynamic-text"></span>
                <span className="block mask-text font-light text-[#CCCCCC] animate-pulse ml-1 -translate-y-1">.</span>
              </div>
            </h1>
            
            <p className="reveal-item text-[#423f3f] mb-12 max-w-[445px] leading-relaxed text-sm tracking-wide">
              Crafting the digital future through clean code and thoughtful design. I engineer robust applications using Next.js and the MERN stack, marrying high-end aesthetics with flawless functionality.
            </p>
            
            {/* Premium Button UI */}
            <div className="flex items-center gap-5 mb-16">
              <button className="reveal-item relative px-8 py-3.5 bg-[#111111] text-white text-sm font-medium rounded-full overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:-translate-y-0.5 transition-all duration-300 ring-1 ring-[#111111]/10 ring-offset-2 ring-offset-[#FAFAFA]">
                View Projects
              </button>
              <button className="reveal-item w-12 h-12 rounded-full border border-[#EAEAEA] bg-white flex items-center justify-center hover:bg-[#F5F5F5] hover:scale-105 transition-all duration-300 shadow-sm text-[#111111]">
                <svg className="w-4 h-4 translate-x-[1px]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>
            
          
          </div>

          {/* FIX 2: Added lg:-translate-y-8 to visually nudge the image up into perfect center */}
          <div className="lg:col-span-4 relative flex justify-center order-1 lg:order-2 w-full lg:-translate-y-8">
            <div className="reveal-img-container relative w-full max-w-[380px] h-[26rem] rounded-full overflow-hidden bg-[#F5F5F5] border border-[#EAEAEA] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)]">
              <Image
                src="/profile.png" 
                alt="Profile picture"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 320px"
                className="reveal-img object-cover"
              />
            </div>
          </div>

          {/* FIX 3: Added 'self-start' and 'pt-4' to break out of center alignment and push to top right */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col justify-start items-end gap-8 lg:gap-12 order-3 lg:pl-10 z-10 w-full self-start pt-4 ">
            {[
              { target: "3", suffix: "+", label: "Internships\nCompleted" },
              { target: "108", suffix: "", label: "GSSoC '25 Rank\nWorldwide" },
              { target: "4", suffix: "+", label: "Full-Stack\nProjects" }
            ].map((stat, index) => (
              <div key={index} className="reveal-item text-left  min-w-[40%]">
                <h3 className="text-4xl md:text-3xl font-light text-[#111111] tracking-tighter mb-1">
                  <span className="counter" data-target={stat.target}>0</span>
                  <span className="text-[#666666]">{stat.suffix}</span>
                </h3>
                <p className="text-[#888888] text-[10px] font-semibold uppercase tracking-[0.2em] whitespace-pre-line leading-relaxed">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

        </div>
        {/* The Scroll Button Placement
        Using 'absolute' pulls it out of the normal document flow so it doesn't 
        push your text off-center. 
      */}
      <div className="absolute bottom-10 right-10 md:bottom-12 md:right-12 z-20">
        <CircularScrollButton />
      </div>
      </Container>
    </Section>
  );
};

export default Hero;