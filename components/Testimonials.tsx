
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-wine font-bold text-sm uppercase tracking-widest block mb-2">Kind Words</span>
          <h2 className="text-4xl md:text-5xl font-serif wine-accent">Client Reviews</h2>
          <div className="w-24 h-1 bg-gold mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map(t => (
            <div key={t.id} className="bg-[#faf7f2] p-10 rounded-[2.5rem] relative card-shadow group">
              <div className="text-gold text-4xl font-serif absolute top-6 left-6 opacity-20">"</div>
              <div className="flex mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <span key={i} className="text-gold">★</span>
                ))}
              </div>
              <p className="text-gray-600 mb-8 italic relative z-10 font-medium leading-relaxed">
                {t.feedback}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-wine rounded-full flex items-center justify-center text-white font-bold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold wine-accent">{t.name}</h4>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400">Verified Client</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
