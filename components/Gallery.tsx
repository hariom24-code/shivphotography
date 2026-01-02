
import React, { useState, useRef } from 'react';
import { GALLERY } from '../constants';
import { GalleryItem, MediaType } from '../types';

const Gallery: React.FC = () => {
  const [items, setItems] = useState<GalleryItem[]>(GALLERY);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedMedia, setSelectedMedia] = useState<GalleryItem | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  
  // Upload Form State
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Wedding');
  const [newType, setNewType] = useState<MediaType>('video');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = ['All', 'Videos', 'Wedding', 'Baby', 'Pre Birthday', 'Couple', 'Event'];

  const filteredItems = items.filter(item => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Videos') return item.type === 'video';
    return item.category === activeFilter;
  });

  const handleUploadClick = () => {
    setIsUploadModalOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const newItem: GalleryItem = {
        id: Date.now().toString(),
        title: newTitle || 'Untitled Work',
        category: newCategory,
        type: newType,
        imageUrl: newType === 'image' ? url : 'https://images.pexels.com/photos/1117132/pexels-photo-1117132.jpeg?auto=compress&cs=tinysrgb&w=800',
        mediaUrl: url
      };
      setItems([newItem, ...items]);
      setIsUploadModalOpen(false);
      setNewTitle('');
      alert('Media uploaded successfully to the gallery!');
    }
  };

  return (
    <section id="gallery" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 md:mb-16 gap-6">
          <div className="text-center md:text-left">
            <span className="text-wine font-bold text-sm uppercase tracking-widest block mb-2">Portfolio</span>
            <h2 className="text-3xl md:text-5xl font-serif wine-accent">Cinematography & Photography</h2>
            <div className="w-20 md:w-24 h-1 bg-gold mx-auto md:mx-0 mt-4 rounded-full"></div>
          </div>
          <button 
            onClick={handleUploadClick}
            className="w-full sm:w-auto bg-wine text-white px-8 py-3 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-gold hover:text-black transition-all shadow-lg"
          >
            <span>+ Upload New Work</span>
          </button>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 md:mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-bold transition-all ${activeFilter === cat ? 'bg-wine text-white shadow-lg' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-like Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredItems.map(item => (
            <div 
              key={item.id} 
              onClick={() => setSelectedMedia(item)}
              className="relative group overflow-hidden rounded-3xl aspect-[4/5] sm:aspect-square lg:aspect-[3/4] cursor-pointer shadow-sm hover:shadow-xl transition-shadow"
            >
              <img 
                src={item.imageUrl} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              
              {item.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 group-hover:scale-125 transition-transform duration-500">
                    <div className="w-0 h-0 border-t-[8px] md:border-t-[10px] border-t-transparent border-l-[14px] md:border-l-[18px] border-l-white border-b-[8px] md:border-b-[10px] border-b-transparent ml-1"></div>
                  </div>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 md:p-8">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-gold text-[10px] md:text-xs font-bold uppercase tracking-widest mb-1 md:mb-2 block">{item.category}</span>
                    <h4 className="text-white text-lg md:text-xl font-serif font-bold">{item.title}</h4>
                  </div>
                  {item.type === 'video' && (
                    <span className="bg-wine text-white text-[8px] md:text-[10px] px-2 py-0.5 rounded font-bold uppercase">Video</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 md:mt-16 text-center">
           <a href="https://instagram.com/Shiv.Photography.Indore" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-wine font-bold text-base md:text-lg hover:text-gold transition-colors">
              <span>Follow Our Daily Work</span>
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.266.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.848 0-3.204.012-3.584.07-4.849.149-3.225 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
           </a>
        </div>
      </div>

      {/* Video/Image Playback Modal */}
      {selectedMedia && (
        <div className="fixed inset-0 z-[1000] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4">
          <button 
            onClick={() => setSelectedMedia(null)}
            className="absolute top-4 right-4 md:top-6 md:right-6 text-white text-3xl md:text-4xl hover:text-gold transition-colors z-[1001] w-12 h-12 flex items-center justify-center bg-white/10 rounded-full"
          >
            ✕
          </button>
          
          <div className="w-full max-w-6xl aspect-video rounded-2xl md:rounded-3xl overflow-hidden bg-black shadow-2xl relative">
            {selectedMedia.type === 'video' ? (
              <video 
                src={selectedMedia.mediaUrl} 
                controls 
                autoPlay 
                className="w-full h-full object-contain"
              ></video>
            ) : (
              <img 
                src={selectedMedia.imageUrl} 
                alt={selectedMedia.title} 
                className="w-full h-full object-contain"
              />
            )}
            <div className="absolute bottom-0 left-0 w-full p-4 md:p-8 bg-gradient-to-t from-black/90 to-transparent">
               <h3 className="text-white text-lg md:text-2xl font-serif font-bold">{selectedMedia.title}</h3>
               <p className="text-gold uppercase tracking-[0.2em] text-[8px] md:text-xs font-bold">{selectedMedia.category}</p>
            </div>
          </div>
        </div>
      )}

      {/* Mock Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-[1000] bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-10 shadow-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl md:text-2xl font-serif wine-accent font-bold mb-6">Add New Work</h3>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold uppercase text-gray-400 mb-1 block">Title</label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  placeholder="e.g. Dream Wedding Highlight"
                  className="w-full border-2 border-gray-100 rounded-xl px-4 py-3 outline-none focus:border-wine transition-all text-sm"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-gray-400 mb-1 block">Category</label>
                <select 
                  value={newCategory}
                  onChange={e => setNewCategory(e.target.value)}
                  className="w-full border-2 border-gray-100 rounded-xl px-4 py-3 outline-none focus:border-wine transition-all text-sm"
                >
                  {categories.filter(c => c !== 'All' && c !== 'Videos').map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-gray-400 mb-1 block">Type</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="type" checked={newType === 'video'} onChange={() => setNewType('video')} className="accent-wine" />
                    <span className="text-xs md:text-sm font-bold">Video</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="type" checked={newType === 'image'} onChange={() => setNewType('image')} className="accent-wine" />
                    <span className="text-xs md:text-sm font-bold">Image</span>
                  </label>
                </div>
              </div>
              <div className="pt-2">
                <input 
                  type="file" 
                  hidden 
                  ref={fileInputRef} 
                  accept={newType === 'video' ? 'video/*' : 'image/*'} 
                  onChange={handleFileChange}
                />
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full border-2 border-dashed border-gray-300 rounded-2xl py-6 md:py-8 text-gray-400 font-bold hover:border-wine hover:text-wine transition-all flex flex-col items-center gap-2"
                >
                  <span className="text-sm">Click to select {newType}</span>
                  <span className="text-[9px] uppercase tracking-tighter">(Max file size 50MB)</span>
                </button>
              </div>
              <div className="flex gap-4 pt-4">
                <button 
                  onClick={() => setIsUploadModalOpen(false)}
                  className="flex-1 bg-gray-100 text-gray-500 py-3 rounded-xl font-bold hover:bg-gray-200 transition-all text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
