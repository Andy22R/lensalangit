import React from 'react';
import { Aperture } from 'lucide-react';

const SplashScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[100] bg-slate-900 flex flex-col items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-primary/20 rounded-full blur-[100px] animate-pulse"></div>
      
      <div className="relative z-10 flex flex-col items-center animate-fade-in-up">
        <div className="relative mb-6">
          <div className="absolute inset-0 bg-brand-primary blur-xl opacity-50 animate-pulse"></div>
          <Aperture className="h-20 w-20 text-brand-primary relative z-10 animate-[spin_10s_linear_infinite]" />
        </div>
        
        <h1 className="font-display font-bold text-4xl text-white tracking-wider mb-2">
          LENSA<span className="text-brand-primary">LANGIT</span>
        </h1>
        <p className="text-gray-400 text-sm tracking-[0.2em] uppercase">Creative Studio AI</p>
        
        <div className="mt-12 w-48 h-1 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-brand-primary animate-[width_2s_ease-in-out_infinite]" style={{ width: '30%' }}></div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;