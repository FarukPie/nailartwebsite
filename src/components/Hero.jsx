import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const containerRef = useRef(null);
  const textRefs = useRef([]);
  // Unsplash image matching "minimalist architecture, gray stone, beige linen, marble, neutral tones"
  // Unsplash image: elegant nail art, minimal, neutral tones
  const heroImage = "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2500&auto=format&fit=crop";

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRefs.current, {
        y: 60,
        opacity: 0,
        duration: 1.4,
        ease: 'power3.out',
        stagger: 0.15,
        delay: 0.4
      });
      
      gsap.to('.hero-bg', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[100dvh] overflow-hidden flex items-end">
      {/* Background Image with Parallax */}
      <div className="absolute inset-0 w-full h-[130%] -top-[15%]">
        <div 
          className="hero-bg absolute inset-0 w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent" />
      </div>

      {/* Content strictly in bottom-left third */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-24 md:pb-32 flex flex-col items-start justify-end h-full">
        <div className="max-w-3xl">
          <h1 className="flex flex-col gap-2">
            <span 
              ref={el => textRefs.current[0] = el}
              className="text-white/90 font-sans font-bold text-xl md:text-3xl tracking-tight uppercase"
            >
              Hırrım Tırnak is the
            </span>
            <span 
              ref={el => textRefs.current[1] = el}
              className="font-drama text-white text-5xl md:text-7xl lg:text-[9rem] leading-none mb-6 block"
              style={{ paddingBottom: '0.1em' }} /* Prevents italic clipping */
            >
              Elegance.
            </span>
          </h1>
          
          <div ref={el => textRefs.current[2] = el} className="mt-8">
            <a href="#portfolio" className="btn-magnetic inline-block px-8 py-4 md:px-10 md:py-5 rounded-[3rem] bg-accent text-white text-base md:text-lg font-semibold tracking-wide">
              <span className="relative z-10 flex items-center gap-3">
                Portfolio Incele
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
