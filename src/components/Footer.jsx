import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-dark text-white rounded-t-[4rem] px-6 md:px-8 pt-16 md:pt-20 pb-8 md:pb-10 relative z-30 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row justify-between gap-12 md:gap-8 border-b border-white/10 pb-12 md:pb-16">
        <div className="md:w-1/3">
          <h2 className="font-serif italic text-4xl mb-6 text-accent">Hırrım Tırnak</h2>
          <p className="text-white/60 text-sm leading-relaxed mb-8 max-w-xs">
            Kişiye özel, kusursuz ve pürüzsüz tırnak sanatı. Her detayında zarafet ve profesyonellik gizli.
          </p>
          <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-4 py-2">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
            <span className="font-data text-xs tracking-widest uppercase">System Operational</span>
          </div>
        </div>

        <div className="flex gap-8 md:gap-16 md:w-1/2 md:justify-end">
          <div className="flex flex-col gap-4">
            <h4 className="font-data text-xs tracking-widest uppercase text-white/40 mb-2">Menü</h4>
            <a href="#felsefemiz" className="text-sm text-white/80 hover:text-accent transition-colors">Felsefemiz</a>
            <a href="#süreç" className="text-sm text-white/80 hover:text-accent transition-colors">Protokol</a>
            <a href="#portfolio" className="text-sm text-white/80 hover:text-accent transition-colors">Portfolio</a>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="font-data text-xs tracking-widest uppercase text-white/40 mb-2">İletişim</h4>
            <a href="#" className="text-sm text-white/80 hover:text-accent transition-colors">Instagram</a>
            <a href="#" className="text-sm text-white/80 hover:text-accent transition-colors">WhatsApp</a>
            <a href="#" className="text-sm text-white/80 hover:text-accent transition-colors">Lokasyon</a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40 font-data">
        <p>&copy; {new Date().getFullYear()} Hırrım Tırnak. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
