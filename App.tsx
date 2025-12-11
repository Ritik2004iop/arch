import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import VideoSection from './components/VideoSection';
import ProductCard from './components/ProductCard';
import BlogSection from './components/BlogSection';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import MobileBottomNav from './components/MobileBottomNav';
import WhatsAppButton from './components/WhatsAppButton';
import AIChatModal from './components/AIChatModal';
import { PRODUCTS } from './constants';

const App: React.FC = () => {
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans flex flex-col">
      <Navbar onOpenAI={() => setIsAIModalOpen(true)} />
      
      <main className="flex-grow">
        <HeroSlider />
        
        {/* Categories / Quick Features could go here */}
        
        <VideoSection />

        {/* Featured Products */}
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-900">Best Sellers</h2>
                <p className="text-gray-500 mt-2">Upgrade your space with our top-rated collections.</p>
             </div>
             
             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {PRODUCTS.slice(0, 4).map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
             </div>
          </div>
        </section>

        {/* New Arrivals */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="flex justify-between items-end mb-8">
                <div>
                   <h2 className="text-2xl font-bold text-gray-900">New Arrivals</h2>
                   <p className="text-gray-500 text-sm hidden sm:block">Just landed in our store.</p>
                </div>
                <button className="text-primary font-semibold hover:underline">View All</button>
             </div>
             
             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {PRODUCTS.slice(4, 8).map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
             </div>
          </div>
        </section>

        <Testimonials />
        <BlogSection />
      </main>

      <Footer />
      <MobileBottomNav />
      <WhatsAppButton />
      <AIChatModal isOpen={isAIModalOpen} onClose={() => setIsAIModalOpen(false)} />
    </div>
  );
};

export default App;
