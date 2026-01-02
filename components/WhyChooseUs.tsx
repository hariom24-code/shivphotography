
import React from 'react';

const WhyChooseUs: React.FC = () => {
  const points = [
    { title: "Best Quality Photography", icon: "✨" },
    { title: "Experienced Team", icon: "👨‍👩‍👧‍👦" },
    { title: "Affordable Pricing", icon: "💰" },
    { title: "Creative Editing", icon: "🎨" },
    { title: "Client Satisfaction", icon: "😊" },
    { title: "Modern Equipment", icon: "📷" }
  ];

  return (
    <section className="py-24 bg-[#faf7f2]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-wine font-bold text-sm uppercase tracking-widest block mb-2">Our Values</span>
          <h2 className="text-4xl md:text-5xl font-serif wine-accent">Why Choose Us</h2>
          <div className="w-24 h-1 bg-gold mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {points.map((point, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl text-center card-shadow hover:-translate-y-2 transition-transform border border-gray-50 group">
              <span className="text-4xl mb-4 block group-hover:scale-125 transition-transform">{point.icon}</span>
              <h3 className="font-bold wine-accent">{point.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
