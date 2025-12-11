export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  badge?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  comment: string;
  avatar: string;
  rating: number;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  author: string;
}

export interface VideoShort {
  id: number;
  thumbnail: string;
  title: string;
  views: string;
}

export interface NavItem {
  label: string;
  href: string;
  subItems?: NavItem[];
}
