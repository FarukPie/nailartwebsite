import React, { useRef, useLayoutEffect, useState, useEffect } from 'react';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const navRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) setScrolled(true);
      else setScrolled(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(navRef.current, {
        y: -100,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.2
      });
    }, navRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <nav 
        ref={navRef}
        className={`fixed top-4 left-4 right-4 md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-max z-[100] transition-all duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] px-5 py-3 md:px-6 rounded-[2rem] md:rounded-[3rem] flex items-center justify-between md:gap-12
          ${scrolled ? 'bg-background/90 backdrop-blur-xl border border-primary/10 shadow-lg' : 'bg-transparent border border-transparent'}
        `}
      >
        {/* Mobile Toggle Button */}
        <button 
          className={`md:hidden flex items-center p-2 rounded-full transition-all -ml-2 mt-1 ${scrolled ? 'text-textMain' : 'text-white'}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`font-serif italic font-medium tracking-wide text-2xl transition-colors duration-500 drop-shadow-md ${scrolled ? 'text-textMain drop-shadow-none' : 'text-white'}`}>
          Hırrım Tırnak
        </div>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {['Felsefemiz', 'Süreç', 'Portfolio'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className={`text-sm font-medium tracking-wide transition-colors duration-500 hover:text-accent ${scrolled ? 'text-textMain' : 'text-white/80'}`}>
              {item}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a href="#contact" className="hidden md:inline-flex btn-magnetic px-5 py-2.5 rounded-[2rem] bg-accent text-white text-sm font-semibold tracking-wide">
          <span className="relative z-10">İletişime Geç</span>
        </a>
      </nav>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`fixed inset-0 z-[90] bg-dark/95 backdrop-blur-md flex flex-col items-center justify-center gap-8 transition-all duration-500 ease-in-out md:hidden ${menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}
      >
        {['Felsefemiz', 'Süreç', 'Portfolio'].map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase()}`} 
            onClick={() => setMenuOpen(false)}
            className="text-white text-3xl font-serif italic tracking-wide hover:text-accent transition-colors"
          >
            {item}
          </a>
        ))}
        <a 
          href="#contact" 
          onClick={() => setMenuOpen(false)}
          className="mt-8 px-8 py-3 rounded-[2rem] bg-accent text-white text-lg font-semibold tracking-wide shadow-lg"
        >
          İletişime Geç
        </a>
      </div>
    </>
  );
}
