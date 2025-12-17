import React from 'react';
import { Camera, Video, Zap, Check } from 'lucide-react';
import { ServicePackage } from '../types';

const services: ServicePackage[] = [
  {
    id: 'photo',
    title: 'Photography Pro',
    price: 'Rp 3.000.000',
    icon: 'camera',
    features: [
      'Unlimited Shots',
      '50 Foto Edit High-Res',
      '1 Fotografer Senior',
      'Delivery 3 Hari',
      'Online Gallery'
    ]
  },
  {
    id: 'hybrid',
    title: 'Hybrid + Drone',
    price: 'Rp 7.500.000',
    icon: 'zap',
    isPopular: true,
    features: [
      'Foto & Video Cinematic',
      'Drone Coverage (1 Battery)',
      '1 Menit Highlight Video',
      'Color Grading Profesional',
      'AI Enhanced Editing',
      'Album Fisik Premium'
    ]
  },
  {
    id: 'commercial',
    title: 'Commercial Ads',
    price: 'Mulai Rp 10jt',
    icon: 'video',
    features: [
      'Konsep & Scripting',
      'Model & Voice Over',
      'FPV Drone Shot',
      'Multiple Locations',
      'Revisi Unlimited',
      'Full Copyright License'
    ]
  }
];

const Services: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold text-white sm:text-4xl">Paket Layanan</h2>
          <p className="mt-4 text-gray-400">Solusi visual lengkap untuk kebutuhan personal dan bisnis Anda.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {services.map((service) => (
            <div 
              key={service.id} 
              className={`relative flex flex-col p-8 rounded-2xl border ${
                service.isPopular 
                  ? 'bg-slate-800/50 border-brand-primary shadow-[0_0_30px_rgba(6,182,212,0.15)]' 
                  : 'bg-slate-800/30 border-white/5 hover:border-white/20'
              } transition-all duration-300`}
            >
              {service.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand-primary text-black text-xs font-bold uppercase rounded-full tracking-wide">
                  Paling Laris
                </div>
              )}
              
              <div className="mb-6">
                <div className="w-12 h-12 rounded-lg bg-slate-700 flex items-center justify-center text-white mb-4">
                    {service.icon === 'camera' && <Camera />}
                    {service.icon === 'zap' && <Zap className="text-yellow-400" />}
                    {service.icon === 'video' && <Video />}
                </div>
                <h3 className="text-xl font-bold text-white">{service.title}</h3>
                <p className="mt-2 text-2xl font-display font-bold text-brand-primary">{service.price}</p>
              </div>

              <ul className="flex-1 space-y-4 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="h-5 w-5 text-brand-primary mr-3 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a 
                href="#contact"
                onClick={handleScroll}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-colors text-center block cursor-pointer ${
                  service.isPopular 
                    ? 'bg-brand-primary text-black hover:bg-brand-primary/90' 
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                Pilih Paket
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;