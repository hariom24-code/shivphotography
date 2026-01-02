
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=1920" 
          alt="Photography Background" 
          className="w-full h-full object-cover brightness-[0.5] grayscale-[0.2]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-[#faf7f2]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center text-white pt-20 pb-12">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-[10px] md:text-xs font-bold uppercase tracking-[0.3em]">
          Indore's Premier Studio
        </div>
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif mb-6 leading-[1.1] px-2">
          Capturing Your Life's <br className="hidden md:block" />
          Most <span className="italic text-[#d4af37]">Beautiful</span> Moments
        </h1>
        <p className="text-base sm:text-lg md:text-2xl mb-10 text-gray-200 max-w-3xl mx-auto font-light leading-relaxed px-4">
          Professional Photography, Cinematography & Drone Services <br className="hidden sm:block" />
          in the heart of Indore.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
          <a 
            href="https://wa.me/917049634232?text=Hi, I want to book a photography slot with Shiv Photography Indore." 
            className="w-full sm:w-auto bg-[#d4af37] text-black px-8 md:px-10 py-4 rounded-full font-bold text-base md:text-lg hover:bg-white transition-all transform hover:scale-105 shadow-xl text-center"
          >
            Book Your Slot Now
          </a>
          <a 
            href="https://wa.me/917049634232" 
            className="w-full sm:w-auto bg-white/10 backdrop-blur-md border-2 border-white/50 text-white px-8 md:px-10 py-4 rounded-full font-bold text-base md:text-lg hover:bg-white hover:text-wine transition-all shadow-xl flex items-center justify-center gap-2 text-center"
          >
            <span>WhatsApp Inquiry</span>
          </a>
        </div>

        <div className="mt-16 md:mt-20 flex justify-center items-center gap-6 md:gap-12 opacity-80">
          <div className="text-center">
            <p className="text-xl md:text-2xl font-serif font-bold">1000+</p>
            <p className="text-[8px] md:text-[10px] uppercase tracking-widest text-gray-300">Shoots</p>
          </div>
          <div className="w-px h-8 bg-white/20"></div>
          <div className="text-center">
            <p className="text-xl md:text-2xl font-serif font-bold">500+</p>
            <p className="text-[8px] md:text-[10px] uppercase tracking-widest text-gray-300">Clients</p>
          </div>
          <div className="w-px h-8 bg-white/20"></div>
          <div className="text-center">
            <p className="text-xl md:text-2xl font-serif font-bold">5+</p>
            <p className="text-[8px] md:text-[10px] uppercase tracking-widest text-gray-300">Years</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center p-1">
          <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
