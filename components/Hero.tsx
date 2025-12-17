import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl z-0 pointer-events-none">
        <div className="absolute top-20 right-0 w-72 h-72 bg-brand-primary/20 rounded-full blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-brand-accent/20 rounded-full blur-3xl opacity-50"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-brand-primary text-sm font-medium mb-8">
          <Sparkles className="h-4 w-4" />
          <span>Didukung oleh Teknologi AI & Drone 4K</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 leading-tight">
          Tangkap Momen <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
            Dari Langit & Darat
          </span>
        </h1>
        
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400 mb-10">
          Jasa dokumentasi profesional untuk pernikahan, acara, dan properti. 
          Kami menggabungkan sinematografi drone dengan perencanaan AI untuk hasil visual yang spektakuler.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#ai-planner"
            onClick={(e) => handleScroll(e, '#ai-planner')}
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-black bg-brand-primary hover:bg-brand-primary/90 transition-all shadow-[0_0_20px_rgba(6,182,212,0.5)] cursor-pointer"
          >
            Coba AI Planner Gratis
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
          <a
            href="#contact"
            onClick={(e) => handleScroll(e, '#contact')}
            className="inline-flex items-center justify-center px-8 py-3 border border-white/20 text-base font-medium rounded-lg text-white hover:bg-white/10 transition-all backdrop-blur-sm cursor-pointer"
          >
            Hubungi Kami
          </a>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4 border-t border-white/10 pt-8">
            {[
              { label: 'Kualitas Video', val: '4K/60fps' },
              { label: 'Pilot Drone', val: 'Bersertifikat' },
              { label: 'Editing AI', val: 'Cepat & Tajam' },
              { label: 'Klien Puas', val: '100+' },
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-2xl font-bold text-white font-display">{stat.val}</div>
                <div className="text-sm text-gray-500 uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;