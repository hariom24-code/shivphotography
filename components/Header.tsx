
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Offers', href: '#offers' },
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <a href="#home" className="flex flex-col">
          <span className="text-xl md:text-2xl font-serif font-bold wine-accent tracking-tighter leading-none">SHIV PHOTOGRAPHY</span>
          <span className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold">Indore Studio</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="text-sm font-semibold hover:text-[#600000] transition-colors uppercase tracking-wider">
              {link.name}
            </a>
          ))}
        </nav>

        <a href="https://wa.me/917049634232" className="hidden md:block bg-wine text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-opacity-90 transition-all card-shadow">
          Book Your Slot
        </a>

        {/* Mobile Toggle */}
        <button className="md:hidden text-wine text-2xl" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-xl border-t border-gray-100 p-6 flex flex-col space-y-4">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="text-lg font-bold wine-accent py-2 border-b border-gray-50" onClick={() => setIsMenuOpen(false)}>
              {link.name}
            </a>
          ))}
          <a href="https://wa.me/917049634232" className="bg-wine text-white text-center py-4 rounded-xl font-bold">
            WhatsApp Inquiry
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
