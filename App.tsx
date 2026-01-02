
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SpecialOffers from './components/SpecialOffers';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Gallery from './components/Gallery';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFAB from './components/WhatsAppFAB';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#faf7f2] overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <SpecialOffers />
        <Services />
        <Pricing />
        <Gallery />
        <WhyChooseUs />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
};

export default App;
