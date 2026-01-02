
import React from 'react';
import { PRICING } from '../constants';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-[#faf7f2]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-wine font-bold text-sm uppercase tracking-widest block mb-2">Transparent Pricing</span>
          <h2 className="text-4xl md:text-5xl font-serif wine-accent">Simple & Affordable Plans</h2>
          <div className="w-24 h-1 bg-gold mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {PRICING.map((plan, idx) => (
            <div key={idx} className="bg-white p-8 rounded-[2rem] card-shadow flex flex-col border border-gray-100 group hover:border-wine/20 transition-all">
              <h3 className="text-lg font-bold wine-accent mb-1">{plan.name}</h3>
              <div className="flex items-baseline mb-6">
                <span className="text-xs font-bold text-gray-400">INR</span>
                <span className="text-3xl font-serif font-black wine-accent ml-1">₹{plan.price}</span>
              </div>
              
              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                    <span className="text-gold">✔</span> {feature}
                  </li>
                ))}
              </ul>

              <a 
                href={`https://wa.me/917049634232?text=I'm interested in the ${plan.name} plan.`}
                className="w-full text-center py-3 rounded-xl font-bold border-2 border-wine text-wine hover:bg-wine hover:text-white transition-all text-sm"
              >
                Book Now
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-400 mt-12 text-sm">
          * Prices are subject to change based on specific requirements and location.
        </p>
      </div>
    </section>
  );
};

export default Pricing;
