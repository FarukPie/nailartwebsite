import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Philosophy() {
  const sectionRef = useRef(null);
  const textRefs = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRefs.current, {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        }
      });
      
      gsap.to('.philo-bg', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="felsefemiz" ref={sectionRef} className="relative w-full min-h-[70vh] py-20 md:py-32 flex items-center bg-dark overflow-hidden">
      {/* Background with parallax image at low opacity */}
      <div className="absolute inset-0 w-full h-[120%] -top-[10%]">
        <div 
          className="philo-bg absolute inset-0 w-full h-full bg-cover bg-center opacity-15"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2500&auto=format&fit=crop)' }}
        />
        <div className="absolute inset-0 bg-dark/60" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-6">
        <div className="max-w-4xl max-md:text-center">
          <p 
            ref={el => textRefs.current[0] = el}
            className="text-white/60 font-sans text-lg md:text-xl md:tracking-wide tracking-tight mb-8"
          >
            Sıradan bir tırnak sanatı sadece estetik kaygılar taşır: <br className="hidden md:block"/><span className="text-white font-medium">Hızlı, geçici ve basmakalıp.</span>
          </p>
          
          <h2 
            ref={el => textRefs.current[1] = el}
            className="text-white font-sans font-bold text-4xl md:text-5xl lg:text-7xl leading-tight md:leading-[1.1] tracking-tight"
          >
            Bizim odak noktamız ise: <br/>
            <span className="font-drama text-accent block mt-2" style={{ paddingBottom: '0.1em' }}>İz bırakan sanat.</span>
          </h2>
        </div>
      </div>
    </section>
  );
}
