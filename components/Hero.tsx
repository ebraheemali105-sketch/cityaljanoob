import React, { useState, useEffect } from 'react';
import { HERO_IMAGES, COMPANY_INFO } from '../constants';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length);
  };

  return (
    <section id="hero" className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden bg-gray-900">
      {/* Slides */}
      <div className="relative w-full h-full">
        {HERO_IMAGES.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={img}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
        ))}
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
          {COMPANY_INFO.name}
        </h1>
        <p className="text-xl md:text-2xl text-primary font-semibold drop-shadow-md">
          شريكك الموثوق في المعدات والعمالة
        </p>
        <a 
          href="#equipment" 
          className="mt-8 px-8 py-3 bg-primary text-secondary font-bold rounded-full hover:bg-accent hover:text-white transition-colors duration-300"
        >
          تصفح معداتنا
        </a>
      </div>

      {/* Controls */}
      <button
        onClick={nextSlide} // RTL: Next is Left visually if using standard arrows, but strictly next is next index
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-primary text-white hover:text-secondary p-2 rounded-full transition-all z-20"
      >
        <ChevronLeft size={32} />
      </button>
      <button
        onClick={prevSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-primary text-white hover:text-secondary p-2 rounded-full transition-all z-20"
      >
        <ChevronRight size={32} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {HERO_IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? 'bg-primary w-8' : 'bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;