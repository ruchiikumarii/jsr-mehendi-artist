export interface ServicePrice {
  id: string;
  title: string;
  price: string;
  features: string[];
  recommended?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  category: 'Bridal' | 'Arabic' | 'Party';
  imageUrl: string;
  title: string;
}
