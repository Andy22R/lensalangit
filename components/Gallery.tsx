import React from 'react';

const Gallery: React.FC = () => {
  // Using seed to get consistent placeholder images
  const images = [
    { src: 'https://picsum.photos/seed/wedding/800/600', cat: 'Wedding' },
    { src: 'https://picsum.photos/seed/drone1/800/800', cat: 'Drone' },
    { src: 'https://picsum.photos/seed/portrait/800/1000', cat: 'Portrait' },
    { src: 'https://picsum.photos/seed/nature/800/600', cat: 'Nature' },
    { src: 'https://picsum.photos/seed/event/800/800', cat: 'Event' },
    { src: 'https://picsum.photos/seed/arch/800/600', cat: 'Architecture' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="gallery" className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-display font-bold text-white mb-2">Portofolio Terkini</h2>
            <p className="text-gray-400">Karya terbaik dari lensa darat dan udara.</p>
          </div>
          <a 
            href="#contact" 
            onClick={handleScroll}
            className="hidden md:block text-brand-primary hover:text-white transition-colors text-sm font-medium cursor-pointer"
          >
            Request Portofolio Lengkap &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, idx) => (
            <div 
              key={idx} 
              className={`group relative overflow-hidden rounded-xl bg-slate-800 ${
                idx === 2 ? 'md:row-span-2' : ''
              }`}
            >
              <img 
                src={img.src} 
                alt={img.cat} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-medium text-lg">{img.cat}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
            <a 
              href="#contact" 
              onClick={handleScroll}
              className="text-brand-primary font-medium cursor-pointer"
            >
              Request Portofolio Lengkap &rarr;
            </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;