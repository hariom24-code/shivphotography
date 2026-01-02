
import React from 'react';
import { Service, PricingPlan, Testimonial, Offer, GalleryItem } from './types';

export const OFFERS: Offer[] = [
  {
    title: "Pre Birthday / Baby Shoot",
    price: 2999,
    includes: ["Unlimited Photos (Soft Copy)", "2 Cinematic Reels", "Professional Editing"],
    badge: "Limited Time Offer"
  },
  {
    title: "Birthday Photography",
    price: 1999,
    includes: ["Unlimited Photos (Soft Copy)", "1 Edited Reel", "High Resolution Output"],
    badge: "Most Popular"
  }
];

export const SERVICES: Service[] = [
  { id: '1', title: 'Cinematography & Photography', icon: '🎥' },
  { id: '2', title: 'Candid Photography', icon: '📸' },
  { id: '3', title: 'Traditional Photo & Video', icon: '📹' },
  { id: '4', title: 'Drone Photography & Video', icon: '🚁' },
  { id: '5', title: 'Engagement Photoshoot', icon: '💍' },
  { id: '6', title: 'Pre Wedding Photoshoot', icon: '👩‍❤️‍👨' },
  { id: '7', title: 'Wedding Photoshoot', icon: '💒' },
  { id: '8', title: 'Maternity Photoshoot', icon: '🤰' },
  { id: '9', title: 'Baby Welcome Photoshoot', icon: '👶' },
  { id: '10', title: 'Model Photoshoot', icon: '👗' },
  { id: '11', title: 'Fashion Photoshoot', icon: '🕶️' },
  { id: '12', title: 'Product Photoshoot', icon: '🛍️' }
];

export const PRICING: PricingPlan[] = [
  { name: 'Basic Photoshoot', price: 999, features: ['Best Quality', 'Basic Editing', 'Quick Delivery'] },
  { name: 'Baby / Couple', price: 1499, features: ['Professional Lighting', 'Creative Editing', 'Digital Delivery'] },
  { name: 'Birthday / Event', price: 1999, features: ['Unlimited Shots', 'Event Coverage', 'Reels Included'] },
  { name: 'Pre Wedding', price: 2499, features: ['2 Locations', 'Outfit Changes', 'Cinematic Edits'] },
  { name: 'Premium Pre Wedding', price: 4999, features: ['Drone Shots', 'Music Video', 'Extended Edits'] }
];

export const TESTIMONIALS: Testimonial[] = [
  { id: '1', name: 'Rahul Sharma', rating: 5, feedback: 'Amazing experience! They captured our wedding moments so beautifully. Highly recommended for any event in Indore.' },
  { id: '2', name: 'Priya Verma', rating: 5, feedback: 'The baby shoot was fantastic. They were so patient with our little one. The photos turned out to be dreamlike.' },
  { id: '3', name: 'Amit Singh', rating: 5, feedback: 'Affordable pricing and top-notch quality. The drone shots they took for our housewarming were incredible.' }
];

export const GALLERY: GalleryItem[] = [
  { 
    id: 'v1', 
    category: 'Wedding', 
    imageUrl: 'https://images.pexels.com/photos/3352398/pexels-photo-3352398.jpeg?auto=compress&cs=tinysrgb&w=800', 
    mediaUrl: 'https://player.vimeo.com/external/494916462.sd.mp4?s=83204764b8869c9b74051065968d374438b46e8c&profile_id=164&oauth2_token_id=57447761',
    type: 'video', 
    title: 'Cinematic Wedding Highlight' 
  },
  { 
    id: '1', 
    category: 'Wedding', 
    imageUrl: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=800', 
    type: 'image', 
    title: 'Royal Indian Wedding' 
  },
  { 
    id: 'v2', 
    category: 'Couple', 
    imageUrl: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=800', 
    mediaUrl: 'https://player.vimeo.com/external/371845140.sd.mp4?s=3f4e3f36a5a3a1f8f3f8d3f3e3e3e3e3e3e3e3e3&profile_id=164&oauth2_token_id=57447761',
    type: 'video', 
    title: 'Pre-Wedding Cinema' 
  },
  { 
    id: '2', 
    category: 'Baby', 
    imageUrl: 'https://images.pexels.com/photos/3845492/pexels-photo-3845492.jpeg?auto=compress&cs=tinysrgb&w=800', 
    type: 'image', 
    title: 'Adorable Baby Shoot' 
  },
  { 
    id: '3', 
    category: 'Couple', 
    imageUrl: 'https://images.pexels.com/photos/2055225/pexels-photo-2055225.jpeg?auto=compress&cs=tinysrgb&w=800', 
    type: 'image', 
    title: 'Romantic Sunset Couple' 
  },
  { 
    id: '4', 
    category: 'Event', 
    imageUrl: 'https://images.pexels.com/photos/2291462/pexels-photo-2291462.jpeg?auto=compress&cs=tinysrgb&w=800', 
    type: 'image', 
    title: 'Grand Celebration' 
  },
  { 
    id: '5', 
    category: 'Pre Birthday', 
    imageUrl: 'https://images.pexels.com/photos/1543767/pexels-photo-1543767.jpeg?auto=compress&cs=tinysrgb&w=800', 
    type: 'image', 
    title: 'Birthday Joy' 
  },
  { 
    id: '6', 
    category: 'Wedding', 
    imageUrl: 'https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=800', 
    type: 'image', 
    title: 'Vibrant Wedding Decor' 
  }
];
