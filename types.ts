
export interface Service {
  id: string;
  title: string;
  icon: string;
}

export interface PricingPlan {
  name: string;
  price: number;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  feedback: string;
}

export interface Offer {
  title: string;
  price: number;
  includes: string[];
  badge: string;
}

export type MediaType = 'image' | 'video';

export interface GalleryItem {
  id: string;
  category: string;
  imageUrl: string; // Thumbnail for video or actual image
  mediaUrl?: string; // Original video URL or high-res image
  type: MediaType;
  title: string;
}
