import React, { useState, useEffect, useRef } from 'react';
import { MousePointer2, Settings, Type } from 'lucide-react';
import gsap from 'gsap';

// Card 1: Diagnostic Shuffler
const ShufflerCard = () => {
  const [items, setItems] = useState([
    { id: 1, title: 'Analiz & Stil Seçimi', bg: 'bg-background' },
    { id: 2, title: 'Renk ve Doku Eşleştirme', bg: 'bg-accent/20' },
    { id: 3, title: 'Size Özel Tasarım', bg: 'bg-primary/10' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setItems((prev) => {
        const newArr = [...prev];
        const last = newArr.pop();
        newArr.unshift(last);
        return newArr;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-surface border border-primary/10 rounded-[2rem] p-8 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col relative overflow-hidden group">
      <div className="mb-6 flex items-center gap-3 text-primary">
        <Settings size={20} className="group-hover:rotate-90 transition-transform duration-700" />
        <span className="font-data text-xs uppercase tracking-widest font-semibold">Tasarım Algoritması</span>
      </div>
      <h3 className="text-2xl font-bold tracking-tight mb-2">Kişiye Özel Tasarımlar</h3>
      <p className="text-textLight text-sm mb-10 leading-relaxed">
        Sizin tarzınızı analiz ederek, benzersiz ve size özgü konseptler oluşturuyoruz.
      </p>
      
      <div className="relative h-40 mt-auto">
        {items.map((item, i) => (
          <div 
            key={item.id} 
            className={`absolute left-0 right-0 p-4 rounded-xl border border-primary/5 shadow-sm transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${item.bg}`}
            style={{
              top: `${i * 12}px`,
              transform: `scale(${1 - i * 0.05})`,
              opacity: 1 - i * 0.2,
              zIndex: 10 - i
            }}
          >
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="font-sans font-medium text-sm text-textMain">{item.title}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Card 2: Telemetry Typewriter
const TypewriterCard = () => {
  const [text, setText] = useState('');
  const fullText = "Yepyeni bir tırnak sanatı konsepti yükleniyor... Modern çizgiler, estetik dokunuşlar ve sanatsal bir yaklaşım. İşlemler başlatıldı.";
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, index));
      index++;
      if (index > fullText.length) {
        setTimeout(() => { index = 0; setText(''); }, 2000);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-surface border border-primary/10 rounded-[2rem] p-8 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col relative overflow-hidden group">
      <div className="mb-6 flex justify-between items-center text-primary">
        <div className="flex items-center gap-3">
          <Type size={20} />
          <span className="font-data text-xs uppercase tracking-widest font-semibold flex items-center gap-2">
            Canlı Akış
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
          </span>
        </div>
      </div>
      <h3 className="text-2xl font-bold tracking-tight mb-2">Yaratıcı Tasarımlar</h3>
      <p className="text-textLight text-sm mb-10 leading-relaxed">
        Sürekli beslenen yaratıcı fikirlerimizle, tırnaklarınızı gerçek birer sanat eserine dönüştürüyoruz.
      </p>

      <div className="mt-auto bg-dark text-white/90 p-5 rounded-xl font-data text-xs leading-relaxed min-h-[8rem] sm:h-36 relative">
        <div className="absolute top-2 right-3 text-white/30 text-[10px]">OUTPUT_LOG</div>
        <p>
          {text}
          <span className="inline-block w-2.5 h-3 bg-accent ml-1 animate-pulse align-middle" />
        </p>
      </div>
    </div>
  );
};

// Card 3: Cursor Protocol Scheduler
const SchedulerCard = () => {
  const containerRef = useRef(null);
  const cursorRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
      const positions = [
        { x: 30, y: 30, index: 2 },
        { x: 120, y: 30, index: 4 },
        { x: 180, y: 120, isSave: true }
      ];

      positions.forEach((pos, idx) => {
        tl.to(cursorRef.current, {
          x: pos.x,
          y: pos.y,
          duration: 1.2,
          ease: "power2.inOut"
        })
        .to(cursorRef.current, { scale: 0.8, duration: 0.1, ease: "power1.in" })
        .call(() => {
          if(!pos.isSave) setActiveIndex(pos.index);
        })
        .to(cursorRef.current, { scale: 1, duration: 0.1, ease: "power1.out" })
        .to({}, { duration: 0.5 }); // pause
      });
      tl.call(() => setActiveIndex(null));
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-surface border border-primary/10 rounded-[2rem] p-8 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col relative overflow-hidden group">
      <div className="mb-6 flex items-center gap-3 text-primary">
        <MousePointer2 size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        <span className="font-data text-xs uppercase tracking-widest font-semibold flex items-center gap-2">
          Randevu Protokolü
        </span>
      </div>
      <h3 className="text-2xl font-bold tracking-tight mb-2">Profesyonellik</h3>
      <p className="text-textLight text-sm mb-10 leading-relaxed">
        Zamanınıza saygı duyuyoruz. Sadece estetik değil, güvenilir ve sistematik bir hizmet sunuyoruz.
      </p>

      <div className="mt-auto relative rounded-xl border border-primary/5 bg-background p-4 h-36">
        <div className="grid grid-cols-5 gap-2 mb-4">
          {['Pz', 'Sa', 'Ça', 'Pe', 'Cu'].map((day, i) => (
            <div 
              key={i} 
              className={`text-center py-2 rounded-lg text-xs font-mono transition-colors duration-300 ${activeIndex === i ? 'bg-accent text-white shadow-sm' : 'bg-white text-textLight border border-primary/10'}`}
            >
              {day}
            </div>
          ))}
        </div>
        
        <div className="flex justify-end">
          <div className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors duration-300 ${activeIndex !== null ? 'bg-primary text-white' : 'bg-primary/10 text-primary'}`}>
            Kaydet
          </div>
        </div>

        {/* Animated SVG Cursor */}
        <div 
          ref={cursorRef} 
          className="absolute top-0 left-0 w-6 h-6 text-dark fill-current drop-shadow-md z-20"
          style={{ transform: 'translate(0, 0)' }}
        >
          <svg viewBox="0 0 24 24" className="w-full h-full"><path d="M4 2l6 20 4.5-9L22 9 4 2z"/></svg>
        </div>
      </div>
    </div>
  );
};

export default function Features() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="features" ref={containerRef} className="py-20 md:py-32 px-4 md:px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        <div className="feature-card min-h-[26rem] md:h-[28rem]">
          <ShufflerCard />
        </div>
        <div className="feature-card min-h-[26rem] md:h-[28rem]">
          <TypewriterCard />
        </div>
        <div className="feature-card min-h-[26rem] md:h-[28rem]">
          <SchedulerCard />
        </div>
      </div>
    </section>
  );
}
