"use client";
import React from 'react'
import { useState, useEffect } from "react";
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import FeaturedProjects from '../components/sections/FeaturedProjects';
import Experience from '../components/sections/Experience';
import Contact from '../components/sections/Contact';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Preloader from '../components/ui/Preloader';
import { AnimatePresence } from 'framer-motion';
import ImpactEngine from '../components/sections/ImpactEngine';



const HomePage = () => {
  const [isLoading, setIsLoading] = useState(true);

  
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isLoading]);  
  return (
    <>
    {/* AnimatePresence allows Framer Motion to animate components as they 
        unmount (disappear) from the React tree. 
      */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>
      {!isLoading && (
        <>
        <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <FeaturedProjects />
        <ImpactEngine />
        
        <Contact />
      </main>

      <Footer />
      </>
      )}
    </>
  );
};

export default HomePage;