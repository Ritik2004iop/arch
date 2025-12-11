import { Product, Testimonial, BlogPost, VideoShort, NavItem } from './types';

export const NAVIGATION_ITEMS: NavItem[] = [
  { label: 'Home', href: '#' },
  { label: 'Furniture', href: '#furniture' },
  { label: 'Lighting', href: '#lighting' },
  { label: 'Decor', href: '#decor' },
  { label: 'Smart Living', href: '#smart-living' },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Arch ErgoChair Pro',
    price: 299,
    originalPrice: 499,
    rating: 4.8,
    reviews: 124,
    image: 'https://picsum.photos/400/400?random=1',
    category: 'Furniture',
    badge: 'Best Seller'
  },
  {
    id: 2,
    name: 'Lumina Smart Lamp',
    price: 89,
    originalPrice: 120,
    rating: 4.5,
    reviews: 89,
    image: 'https://picsum.photos/400/400?random=2',
    category: 'Lighting',
    badge: 'New'
  },
  {
    id: 3,
    name: 'Minimalist Concrete Vase',
    price: 45,
    rating: 4.9,
    reviews: 210,
    image: 'https://picsum.photos/400/400?random=3',
    category: 'Decor'
  },
  {
    id: 4,
    name: 'Hexagon Wall Panels',
    price: 150,
    originalPrice: 199,
    rating: 4.7,
    reviews: 56,
    image: 'https://picsum.photos/400/400?random=4',
    category: 'Decor'
  },
  {
    id: 5,
    name: 'Nordic Sofa 3-Seater',
    price: 899,
    originalPrice: 1200,
    rating: 4.9,
    reviews: 45,
    image: 'https://picsum.photos/400/400?random=5',
    category: 'Furniture',
    badge: 'Sale'
  },
  {
    id: 6,
    name: 'Smart Ambient Light Strip',
    price: 35,
    rating: 4.4,
    reviews: 320,
    image: 'https://picsum.photos/400/400?random=6',
    category: 'Lighting'
  },
  {
    id: 7,
    name: 'Bamboo Standing Desk',
    price: 450,
    originalPrice: 550,
    rating: 4.8,
    reviews: 98,
    image: 'https://picsum.photos/400/400?random=7',
    category: 'Furniture'
  },
  {
    id: 8,
    name: 'Abstract Canvas Print',
    price: 75,
    rating: 4.6,
    reviews: 67,
    image: 'https://picsum.photos/400/400?random=8',
    category: 'Decor'
  }
];

export const TESTIMONIALS: Testimonial[] = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  name: `Customer ${i + 1}`,
  role: 'Verified Buyer',
  comment: 'The quality of the products is absolutely top-notch. It completely transformed my living space. Highly recommended!',
  avatar: `https://picsum.photos/100/100?random=${20 + i}`,
  rating: 5
}));

export const BLOGS: BlogPost[] = [
  {
    id: 1,
    title: 'Top 10 Minimalist Design Trends for 2025',
    excerpt: 'Discover the latest trends that are shaping the future of interior design. Less is more.',
    date: 'Oct 12, 2024',
    image: 'https://picsum.photos/600/400?random=30',
    author: 'Sarah Jenkins'
  },
  {
    id: 2,
    title: 'How to Choose the Perfect Lighting',
    excerpt: 'Lighting can make or break a room. Here is a guide to selecting the right ambiance.',
    date: 'Oct 15, 2024',
    image: 'https://picsum.photos/600/400?random=31',
    author: 'Mike Ross'
  },
  {
    id: 3,
    title: 'The Art of Smart Living',
    excerpt: 'Integrating technology into your home without sacrificing aesthetics.',
    date: 'Oct 20, 2024',
    image: 'https://picsum.photos/600/400?random=32',
    author: 'Davina Claire'
  }
];

export const SHORT_VIDEOS: VideoShort[] = [
  { id: 1, thumbnail: 'https://picsum.photos/300/533?random=40', title: 'Setup Tour', views: '1.2M' },
  { id: 2, thumbnail: 'https://picsum.photos/300/533?random=41', title: 'Unboxing Lamp', views: '856K' },
  { id: 3, thumbnail: 'https://picsum.photos/300/533?random=42', title: 'Desk Makeover', views: '2.4M' },
  { id: 4, thumbnail: 'https://picsum.photos/300/533?random=43', title: 'Cozy Vibes', views: '500K' },
  { id: 5, thumbnail: 'https://picsum.photos/300/533?random=44', title: 'Smart Home', views: '100K' },
  { id: 6, thumbnail: 'https://picsum.photos/300/533?random=45', title: 'DIY Decor', views: '3.1M' },
];

export const HERO_SLIDES = [
  {
    id: 1,
    image: 'https://picsum.photos/1600/600?random=50',
    title: 'Redefine Your Space',
    subtitle: 'Premium architectural furniture for the modern home.',
    cta: 'Shop Now'
  },
  {
    id: 2,
    image: 'https://picsum.photos/1600/600?random=51',
    title: 'Smart Lighting Solutions',
    subtitle: 'Control your ambiance with a touch.',
    cta: 'Explore'
  },
  {
    id: 3,
    image: 'https://picsum.photos/1600/600?random=52',
    title: 'Minimalist Decor',
    subtitle: 'Less clutter, more life.',
    cta: 'View Collection'
  }
];
