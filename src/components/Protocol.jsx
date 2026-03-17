import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const cards = [
  {
    step: '01',
    title: 'Analiz & Tasarım',
    desc: 'Tırnak yapınız incelenir ve istekleriniz doğrultusunda konsept belirlenir. Detaylı bir sanat planı çıkartılır.',
    type: 'geometric'
  },
  {
    step: '02',
    title: 'Hassas Uygulama',
    desc: 'En kaliteli malzemelerle, santimetrekareye özen göstererek, seçtiğiniz tasarım titizlikle uygulanır.',
    type: 'scanner'
  },
  {
    step: '03',
    title: 'Son Rötuş & Teslim',
    desc: 'Uygulama sonrası koruyucu katmanlar atılır ve mükemmel, pürüzsüz görünüm için final kontrolleri yapılır.',
    type: 'waveform'
  }
];

export default function Protocol() {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 768px)", () => {
        // Stacking interaction for desktop
        cardRefs.current.forEach((card, i) => {
          if (!card) return;
          
          ScrollTrigger.create({
            trigger: card,
            start: "top 12%",
            endTrigger: containerRef.current,
            end: "bottom bottom",
            pin: true,
            pinSpacing: false,
          });

          if (i > 0) {
            gsap.to(cardRefs.current[i - 1], {
              scale: 0.9,
              filter: "blur(10px)",
              opacity: 0.5,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "top 15%",
                scrub: true,
              }
            });
          }
        });
      });

      mm.add("(max-width: 767px)", () => {
        // Simple sequential fade up for mobile
        cardRefs.current.forEach((card, i) => {
          if (!card) return;
          gsap.from(card, {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            }
          });
        });
      });
    }, containerRef);
    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section id="süreç" ref={containerRef} className="relative w-full py-20 md:py-32 px-4 md:px-6 max-w-5xl mx-auto z-20">
      <div className="mb-20 md:mb-32">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
          İşlem <span className="font-drama text-accent font-normal hidden md:inline">Protokolü.</span>
        </h2>
        <h2 className="text-4xl md:text-6xl font-drama text-accent md:hidden mt-2">Protokolü.</h2>
      </div>

      <div className="relative h-full pb-32">
        {cards.map((item, index) => (
          <div 
            key={index} 
            ref={el => cardRefs.current[index] = el}
            className="w-full min-h-[50vh] md:h-[60vh] bg-surface rounded-[2rem] border border-primary/10 shadow-lg p-6 md:p-16 mb-16 md:mb-0 flex flex-col md:flex-row gap-8 md:gap-12 items-center"
            style={{ zIndex: index * 10 }}
          >
            {/* Visual Part */}
            <div className="w-full md:w-1/2 h-56 md:h-full rounded-[1.5rem] bg-background border border-primary/5 flex items-center justify-center relative overflow-hidden">
              {item.type === 'geometric' && (
                <svg className="w-32 h-32 text-primary animate-[spin_20s_linear_infinite]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
                  <circle cx="50" cy="50" r="40" strokeDasharray="4 4"/>
                  <path d="M50 10 L90 90 L10 90 Z" strokeDasharray="2 2" />
                  <circle cx="50" cy="50" r="20" />
                </svg>
              )}
              {item.type === 'scanner' && (
                <div className="w-full h-full p-4 relative">
                  <div className="w-full h-full grid grid-cols-8 grid-rows-4 gap-2 opacity-20">
                    {Array.from({length: 32}).map((_, i) => (
                      <div key={i} className="bg-primary rounded-sm" />
                    ))}
                  </div>
                  <div className="absolute top-0 left-0 w-full h-1 bg-accent shadow-[0_0_15px_rgba(197,189,182,0.8)] animate-[scan_3s_ease-in-out_infinite]" />
                </div>
              )}
              {item.type === 'waveform' && (
                <svg className="w-full h-32 text-primary" viewBox="0 0 200 50" fill="none" stroke="currentColor" strokeWidth="2">
                  <path 
                    d="M0,25 C20,25 30,5 50,25 C70,45 80,5 100,25 C120,45 130,5 150,25 C170,45 180,25 200,25" 
                    className="stroke-dash-anim"
                  />
                  <style>
                    {`
                      .stroke-dash-anim {
                        stroke-dasharray: 200;
                        stroke-dashoffset: 200;
                        animation: dash 3s ease-in-out infinite alternate;
                      }
                      @keyframes dash { to { stroke-dashoffset: 0; } }
                      @keyframes scan { 0%, 100% { top: 10%; } 50% { top: 90%; } }
                    `}
                  </style>
                </svg>
              )}
            </div>
            
            {/* Text Part */}
            <div className="w-full md:w-1/2 flex flex-col justify-center">
              <span className="font-data text-accent text-sm md:text-lg mb-4 block">STEP_{item.step}</span>
              <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">{item.title}</h3>
              <p className="text-textLight text-lg md:text-xl leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
