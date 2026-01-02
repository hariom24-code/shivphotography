
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', service: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMsg = `Hi Shiv Photography!%0A%0A*New Booking Inquiry*%0A------------------%0AName: ${formData.name}%0APhone: ${formData.phone}%0AService: ${formData.service}%0AMessage: ${formData.message}`;
    window.open(`https://wa.me/917049634232?text=${whatsappMsg}`, '_blank');
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-[#faf7f2]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16">
          {/* Left Column - Contact Info & Form */}
          <div className="order-2 lg:order-1">
            <span className="text-wine font-bold text-sm uppercase tracking-widest block mb-2 text-center lg:text-left">Get In Touch</span>
            <h2 className="text-3xl md:text-5xl font-serif wine-accent mb-8 text-center lg:text-left">Book Your Slot Now</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
              <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Your Name</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="e.g. Rahul Sharma"
                    className="w-full bg-white border-2 border-gray-100 rounded-xl md:rounded-2xl px-5 md:px-6 py-3 md:py-4 focus:border-gold outline-none transition-all text-sm"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Phone Number</label>
                  <input 
                    required 
                    type="tel" 
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full bg-white border-2 border-gray-100 rounded-xl md:rounded-2xl px-5 md:px-6 py-3 md:py-4 focus:border-gold outline-none transition-all text-sm"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Select Service</label>
                <select 
                  className="w-full bg-white border-2 border-gray-100 rounded-xl md:rounded-2xl px-5 md:px-6 py-3 md:py-4 focus:border-gold outline-none transition-all appearance-none text-sm cursor-pointer"
                  value={formData.service}
                  onChange={e => setFormData({...formData, service: e.target.value})}
                >
                  <option value="">Choose a Service</option>
                  <option value="Wedding">Wedding Shoot</option>
                  <option value="Pre-Wedding">Pre-Wedding Shoot</option>
                  <option value="Baby">Baby Shoot</option>
                  <option value="Birthday">Birthday Shoot</option>
                  <option value="Commercial">Commercial/Model Shoot</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Your Message</label>
                <textarea 
                  rows={4} 
                  placeholder="Tell us about your event..."
                  className="w-full bg-white border-2 border-gray-100 rounded-xl md:rounded-2xl px-5 md:px-6 py-3 md:py-4 focus:border-gold outline-none transition-all resize-none text-sm"
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <button type="submit" className="w-full bg-wine text-white py-4 md:py-5 rounded-xl md:rounded-2xl font-bold text-base md:text-lg hover:bg-gold hover:text-black transition-all shadow-xl">
                Send Inquiry via WhatsApp
              </button>
            </form>

            <div className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl md:rounded-2xl flex items-center justify-center text-wine shadow-sm">📞</div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-400">Call Us</p>
                    <p className="font-bold text-sm md:text-base">+91 7049634232</p>
                  </div>
               </div>
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl md:rounded-2xl flex items-center justify-center text-wine shadow-sm">✉</div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-400">Email Us</p>
                    <p className="font-bold text-sm md:text-base break-all">shivphotographyindore@gmail.com</p>
                  </div>
               </div>
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl md:rounded-2xl flex items-center justify-center text-wine shadow-sm">📍</div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-400">Our Studio</p>
                    <p className="font-bold text-sm md:text-base">Tilak Nagar, Indore</p>
                  </div>
               </div>
            </div>
          </div>

          {/* Right Column - Map */}
          <div className="order-1 lg:order-2 h-[300px] md:h-[400px] lg:h-full min-h-[300px] md:min-h-[500px] rounded-3xl md:rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.123!2d75.90!3d22.72!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd0000000001%3A0x0!2zMjLCsDQzJzA4LjgiTiA3NfKwNTQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Shiv Photography Indore Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
