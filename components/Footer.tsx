
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <a href="#" className="flex flex-col mb-6">
              <span className="text-3xl font-serif font-bold wine-accent tracking-tighter leading-none">SHIV PHOTOGRAPHY</span>
              <span className="text-xs uppercase tracking-[0.3em] text-gray-400 font-semibold">Indore Studio</span>
            </a>
            <p className="text-gray-500 max-w-sm mb-8 leading-relaxed">
              We believe in capturing emotions, not just poses. Our Indore-based studio specializes in cinematic storytelling and premium photography for all your special occasions.
            </p>
            <div className="flex gap-4">
               <a href="https://instagram.com/Shiv.Photography.Indore" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#faf7f2] rounded-full flex items-center justify-center text-wine hover:bg-wine hover:text-white transition-all">
                  IG
               </a>
               <a href="#" className="w-10 h-10 bg-[#faf7f2] rounded-full flex items-center justify-center text-wine hover:bg-wine hover:text-white transition-all">
                  FB
               </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold wine-accent mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#home" className="hover:text-gold">Home</a></li>
              <li><a href="#services" className="hover:text-gold">Services</a></li>
              <li><a href="#pricing" className="hover:text-gold">Pricing</a></li>
              <li><a href="#gallery" className="hover:text-gold">Gallery</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold wine-accent mb-6 uppercase tracking-widest text-sm">Reach Us</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li className="flex gap-2">
                <span className="text-gold">📍</span>
                <span>Kanadia Main Rd, Sector B, Tilak Nagar, Indore, 452016</span>
              </li>
              <li className="flex gap-2">
                <span className="text-gold">📞</span>
                <span>+91 7049634232</span>
              </li>
              <li className="flex gap-2">
                <span className="text-gold">✉</span>
                <a href="mailto:shivphotographyindore@gmail.com" className="hover:text-wine transition-colors">shivphotographyindore@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} Shiv Photography Indore. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[10px] uppercase font-bold tracking-widest text-gray-400">
            <a href="#" className="hover:text-wine">Privacy Policy</a>
            <a href="#" className="hover:text-wine">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
