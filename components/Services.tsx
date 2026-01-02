
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 md:mb-16 gap-6 text-center md:text-left">
          <div className="text-left w-full md:w-auto">
            <span className="text-wine font-bold text-sm uppercase tracking-widest block mb-2">Expertise</span>
            <h2 className="text-3xl md:text-5xl font-serif wine-accent">Professional Services</h2>
            <p className="text-gray-500 mt-4 max-w-xl text-sm md:text-base">From cinematic weddings to professional product photography, we cover a wide range of creative visual services in Indore.</p>
          </div>
          <a href="https://wa.me/917049634232?text=I'd like to discuss a project." className="text-wine font-bold border-b-2 border-gold pb-1 hover:text-gold transition-colors text-base md:text-lg">
            Discuss Your Project →
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {SERVICES.map((service) => (
            <div key={service.id} className="p-6 md:p-8 rounded-2xl md:rounded-3xl bg-[#faf7f2] hover:bg-wine group transition-all duration-300 flex flex-col items-center text-center cursor-default">
              <span className="text-3xl md:text-4xl mb-3 md:mb-4 group-hover:scale-110 transition-transform block">
                {service.icon}
              </span>
              <h3 className="font-bold text-gray-800 group-hover:text-white transition-colors text-xs md:text-sm lg:text-base leading-tight">
                {service.title}
              </h3>
            </div>
          ))}
        </div>
        
        <div className="mt-12 md:mt-16 p-6 md:p-10 bg-wine rounded-2xl md:rounded-[2rem] text-white flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-8 card-shadow">
           <div className="text-center lg:text-left">
             <h4 className="text-xl md:text-2xl font-serif mb-2">Need a Custom Package?</h4>
             <p className="opacity-80 text-sm md:text-base">Tell us your requirements and we will create a tailored photography experience for you.</p>
           </div>
           <a href="https://wa.me/917049634232?text=Hi, I need a custom photography package." className="w-full lg:w-auto bg-gold text-black px-8 py-3 md:py-4 rounded-xl font-bold whitespace-nowrap hover:bg-white transition-colors text-center text-sm md:text-base">
             Contact for Custom Quote
           </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
