import React, { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Philosophy from './components/Philosophy';
import Protocol from './components/Protocol';
import Portfolio from './components/Portfolio';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useLayoutEffect(() => {
    // Smoother scroll logic or general setups can go here 
    // All ScrollTriggers should be refreshed if needed
    ScrollTrigger.refresh();
  }, []);

  return (
    <div className="relative w-full text-textMain bg-background font-sans overflow-x-clip">
      <Navbar />
      <Hero />
      <main>
        <Features />
        <Philosophy />
        <Protocol />
        <Portfolio />
      </main>
      <Footer />
    </div>
  );
}

export default App;
