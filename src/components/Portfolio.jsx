import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';

export default function Portfolio() {
  const ctaRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ctaRef.current, {
        scale: 0.95,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 85%",
        }
      });
    }, ctaRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="portfolio" className="relative w-full py-20 md:py-32 px-4 md:px-6 bg-surface z-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-20 text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Sanatımızı <span className="font-drama text-accent font-normal italic">Keşfedin.</span>
          </h2>
          <p className="text-textLight text-lg">
            Sıradanlıktan uzak, tamamen kişisel ve profesyonel dokunuşlarla hazırladığımız bazı seçili tasarımlar.
          </p>
        </div>

        {/* CSS Masonry-ish Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24 md:mb-32">
          {[
            "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop", // elegant nails
            "https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?q=80&w=800&auto=format&fit=crop", // creative art
            "https://images.unsplash.com/photo-1605372421469-6338b5550a26?q=80&w=800&auto=format&fit=crop"  // beautiful hand
          ].map((url, i) => (
            <div key={i} className={`group relative rounded-[2rem] overflow-hidden bg-background aspect-[4/5] cursor-pointer ${i%2 !== 0 ? 'md:translate-y-8' : ''}`}>
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-105"
                style={{ backgroundImage: `url(${url})` }}
              />
              <div className="absolute inset-0 bg-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div id="contact" ref={ctaRef} className="w-full bg-dark rounded-[3rem] p-8 md:p-24 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-dark via-primary/20 to-dark" />
          <div className="relative z-10 w-full max-w-2xl mx-auto">
            <h2 className="text-white text-3xl md:text-6xl font-bold mb-6 md:mb-8 tracking-tight">
              Tasarımınıza Başlayalım.
            </h2>
            <p className="text-white/70 text-base md:text-xl mb-10 md:mb-12">
              Randevu almak veya aklınızdaki konsepti danışmak için şimdi iletişime geçin.
            </p>
            <button className="btn-magnetic px-8 md:px-12 py-4 md:py-5 rounded-[3rem] bg-accent text-white text-base md:text-lg font-semibold tracking-wide w-full md:w-auto">
              <span className="relative z-10">Bize Ulaşın</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
