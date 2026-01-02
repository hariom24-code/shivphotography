
import React from 'react';
import { OFFERS } from '../constants';

const SpecialOffers: React.FC = () => {
  return (
    <section id="offers" className="py-24 bg-[#faf7f2]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-wine font-bold text-sm uppercase tracking-widest block mb-2">Exclusive Deals</span>
          <h2 className="text-4xl md:text-5xl font-serif wine-accent">Special Seasonal Offers</h2>
          <div className="w-24 h-1 bg-gold mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {OFFERS.map((offer, idx) => (
            <div key={idx} className="bg-white rounded-3xl overflow-hidden card-shadow group hover:-translate-y-2 transition-all duration-500 border border-gold/10">
              <div className="p-8 md:p-12 relative">
                <div className="absolute top-6 right-6 bg-gold text-black text-[10px] font-black uppercase tracking-tighter px-3 py-1 rounded-full shadow-sm animate-pulse">
                  {offer.badge}
                </div>
                <h3 className="text-2xl font-serif font-bold mb-2 wine-accent">{offer.title}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-3xl font-serif font-black text-wine">₹{offer.price}</span>
                  <span className="text-gray-400 text-sm line-through">₹{offer.price + 1000}</span>
                </div>
                
                <ul className="space-y-4 mb-10">
                  {offer.includes.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-600">
                      <span className="w-5 h-5 bg-gold/20 rounded-full flex items-center justify-center text-[10px] text-wine">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>

                <a 
                  href={`https://wa.me/917049634232?text=Hi, I am interested in the ${offer.title} offer.`}
                  className="block text-center bg-wine text-white py-4 rounded-2xl font-bold group-hover:bg-gold group-hover:text-black transition-all"
                >
                  Claim This Offer Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
